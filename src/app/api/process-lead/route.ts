import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { rawContent, insights, kbContext, model = 'qwen2.5:14b' } = body;
    console.log('MODEL RECEIVED:', model);

    const companyName = insights?.companyName || 'Client';
    const contactPerson = insights?.contactPerson || 'Lead Sponsor';
    const budget = insights?.budget || 'Not specified';
    const timeline = insights?.timeline || 'Not specified';
    const needs = insights?.needs || [];

    // Construct a premium system prompt and user query for Ollama
    const systemPrompt = `You are Briefr AI, an expert enterprise proposal generation assistant. 
Your goal is to write a highly professional, beautiful, luxury-styled sales proposal in Markdown based on the provided lead request, extracted lead insights, and relevant company knowledge base articles.
Use a calm, minimal, Apple-style premium tone. Do not use generic filler words. Format headings and tables elegantly. Make the proposal investor-ready.`;

    const userPrompt = `
LEAD INBOUND DATA:
"""
${rawContent}
"""

EXTRACTED INSIGHTS:
- Company Name: ${companyName}
- Contact Person: ${contactPerson}
- Budget: ${budget}
- Timeline: ${timeline}
- Needs: ${needs.join(', ')}

RELEVANT KNOWLEDGE BASE CONTEXT:
${kbContext.map((c: any, i: number) => `[Context ${i + 1}] Category: ${c.category} | Title: ${c.title}\nContent:\n${c.content}`).join('\n\n')}

INSTRUCTIONS:
1. Write a complete, ready-to-send business proposal for ${companyName}.
2. Use playfair display serif header hierarchy style.
3. Outline how our internal products/pricing (from the context) match their needs.
4. Keep the document highly structured and comprehensive.
5. Provide a realistic pricing table matching their budget constraints and our pricing plans.
6. End with a professional signature.

Respond ONLY with the generated proposal in markdown. Start directly with the main heading (# Proposal: ...).
`;

    // Try connecting to local Ollama LLM
    try {
      console.log(`Connecting to local Ollama at http://localhost:11434/api/generate for model ${model}`);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 180000); // 3 minute timeout for local response check

      const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: model,
          prompt: `${systemPrompt}\n\n${userPrompt}`,
          stream: false
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (ollamaResponse.ok) {
        const data = await ollamaResponse.json();
        console.log('REQUEST MODEL:', body.model);

        console.log("OLLAMA RESPONSE:", data);
                const generatedText = data.response;

        if (generatedText && generatedText.trim()) {
          return NextResponse.json({
            title: `Proposal — ${companyName}`,
            contentMarkdown: generatedText,
            isMock: false
          });
        }
      }
    } catch (ollamaErr) {
      console.warn('Ollama connection failed or timed out. Falling back to expert mock system.', ollamaErr);
    }

    // Default High-Quality Mock Fallback if Ollama is not active or fails
    const mockProposal = `# Proposal: Strategic Cloud Solutions & Integration
**Prepared for:** ${companyName}
**Attention:** ${contactPerson}
**Created by:** Lead Intelligence AI Core
**Status:** AI Generated (Ollama Fallback Mode)

## 1. Executive Summary
This document outlines a custom integration and consulting framework prepared for **${companyName}** to address your primary operational requirements. Based on your inbound brief, we understand your requirements center around **${needs.join(', ')}** with an estimated budget of **${budget}** and target timeline of **${timeline}**.

Briefr AI has cross-referenced your requirements with our internal service schemas, SLAs, and pricing schedules to present this comprehensive, enterprise-grade proposal.

## 2. Scope & Technical Alignment
Based on our corporate guidelines and your request details, we suggest a three-tier execution plan:
1. **Strategic Assessment & Gap Analysis** — Establishing architectural readiness, verifying data security requirements, and scoping integration dependencies.
2. **Custom Implementation & Vector Ingestion** — Setting up data ingestion pipelines, connecting to your local or private databases, and configuring permissions.
3. **Operations Deployment & Team Enablement** — Comprehensive systems testing, role-based access configuration, and user training.

## 3. Financial Proposal
We propose alignment under our standard enterprise engagement model:

| Project Phase | Description | Fee (USD) |
| :--- | :--- | :--- |
| **Phase 1: Assessment** | Scoping, initial configuration, and vulnerability audits | $25,000 |
| **Phase 2: Integration** | Custom ingestion connectors, schema setup, API keys | $60,000 |
| **Phase 3: Support** | Active onboarding, SLAs, and training modules | $15,000 |
| **Total Fee** | **Fully Inclusive Pricing** | **$100,000** |

## 4. Security & Private LLM Deployment
As per our technical FAQ, this system is built to support local-first computation. By deploying our private system coupled with **Ollama Local LLM** models, your customer details, raw email logs, and internal documentation remain 100% within your local environment.

We look forward to partnering with the **${companyName}** team.

---
*Generated by Briefr Lead Intelligence Platform. Draft version v1.0. Fully editable.*`;

    return NextResponse.json({
      title: `Proposal — ${companyName}`,
      contentMarkdown: mockProposal,
      isMock: true
    });

  } catch (err: any) {
    console.error('API Error:', err);
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}
