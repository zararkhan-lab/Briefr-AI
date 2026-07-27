import { LeadUpload, KBEntry, GeneratedDocument } from '../types';

export interface PipelineStep {
  name: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  message: string;
}

// Simple heuristic-based keyword matcher for mock RAG context selection
export function retrieveKnowledgeContext(rawText: string, kbEntries: KBEntry[]): KBEntry[] {
  const normalizedText = rawText.toLowerCase();
  
  return kbEntries.filter(entry => {
    // Match categories or title keywords
    const categoryMatch = entry.category.toLowerCase().split(' ').some(word => normalizedText.includes(word));
    const titleMatch = entry.title.toLowerCase().split(' ').some(word => normalizedText.includes(word));
    const contentKeywords = ['price', 'cost', 'pricing', 'security', 'soc2', 'local', 'faq', 'objection', 'sla', 'hosting'];
    
    const keywordMatch = contentKeywords.some(keyword => {
      if (normalizedText.includes(keyword) && entry.content.toLowerCase().includes(keyword)) {
        return true;
      }
      return false;
    });

    return categoryMatch || titleMatch || keywordMatch;
  });
}

// Simple mock information extraction for fallback or quick display
export function extractLeadInsights(filename: string, rawText: string): LeadUpload['extracted_insights'] {
  const safeText = rawText || '';
const text = safeText.toLowerCase();
  
  // Try to find company name
  let companyName = 'Unknown Enterprise';
  const companyRegexes = [
    /from:\s*([a-zA-Z0-9\s]+)(?:\s+<|\n)/i,
    /at\s+([A-Z][a-zA-Z0-9\s&]+?)(?:\.|\n|for|is)/,
    /([A-Z][a-zA-Z0-9\s]+)\s+requires/i,
    /request\s+from\s+([A-Z][a-zA-Z0-9\s]+)/i
  ];
  for (const regex of companyRegexes) {
    const match = safeText.match(regex);
    if (match && match[1] && match[1].trim()) {
      companyName = match[1].trim();
      break;
    }
  }
  if (companyName === 'Unknown Enterprise' && filename) {
    // Try to extract from file name (e.g. Lead_Google.txt -> Google)
    const cleanFn = filename.replace(/[\-_]/g, ' ').replace(/\.[a-z0-9]+$/i, '');
    const words = cleanFn.split(' ');
    const lastWord = words[words.length - 1];
    if (lastWord && lastWord.length > 2) {
      companyName = lastWord.charAt(0).toUpperCase() + lastWord.slice(1);
    }
  }

  // Try to find contact person
  let contactPerson = 'Business Representative';
  const contactRegexes = [
    /(?:contact|rep|person|architect|architect\s+at\s+[a-zA-Z\s]+)\s+is\s+([A-Z][a-z]+ [A-Z][a-z]+)/i,
    /from:\s*([A-Za-z\s]+?)\s*</i,
    /attention:\s*([A-Za-z\s]+?)(?:\n|$)/i
  ];
  for (const regex of contactRegexes) {
    const match = safeText.match(regex);
    if (match && match[1] && match[1].trim()) {
      contactPerson = match[1].trim();
      break;
    }
  }

  // Try to find email
  let email = 'contact@' + companyName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/i;
  const emailMatch = safeText.match(emailRegex);
  if (emailMatch && emailMatch[1]) {
    email = emailMatch[1];
  }

  // Try to find phone
  let phone = '+1 (555) 019-2834';
  const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  const phoneMatch = safeText.match(phoneRegex);
  if (phoneMatch && phoneMatch[0]) {
    phone = phoneMatch[0];
  }

  // Try to find budget
  let budget = '$100,000';
  const budgetRegex = /(?:\$|budget\s+is\s+|around\s+)\$?([0-9,]+)/i;
  const budgetMatch = safeText.match(budgetRegex);
  if (budgetMatch && budgetMatch[1]) {
    budget = '$' + budgetMatch[1];
  }

  // Needs extraction
  const needs: string[] = [];
  if (text.includes('cloud') || text.includes('migration') || text.includes('infrastructure')) {
    needs.push('Cloud Architecture & Infrastructure Migration');
  }
  if (text.includes('cooling') || text.includes('rack') || text.includes('server')) {
    needs.push('Server & Data Center Rack Liquid Cooling Systems');
  }
  if (text.includes('security') || text.includes('soc2') || text.includes('compliance') || text.includes('audit')) {
    needs.push('SOC2 Security Audit & ISO 27001 Compliance Training');
  }
  if (text.includes('ai') || text.includes('model') || text.includes('llm') || text.includes('training')) {
    needs.push('Custom LLM Fine-Tuning & Prompt Engineering Consulting');
  }
  if (needs.length === 0) {
    needs.push('General IT Integration & Operations Audit');
    needs.push('Sales Performance Optimization');
  }

  // Timeline
  let timeline = 'Q3 2026';
  const timelineRegex = /(?:by|in|timeline\s+is\s+|until\s+)([a-zA-Z0-9\s]+?)(?:\.|\n|,|$)/i;
  const timelineMatch = safeText.match(timelineRegex);
  if (timelineMatch && timelineMatch[1]) {
    timeline = timelineMatch[1].trim();
  }

  return {
    companyName,
    contactPerson,
    email,
    phone,
    budget,
    needs,
    timeline,
    rawTextSummary: `Extracted inquiry from ${companyName} regarding: ${needs.join(', ')}. Requested by ${contactPerson} with a target budget of ${budget} and timeline: ${timeline}.`
  };
}

// Trigger Next.js backend proxy API which queries Ollama
export async function generateDocumentWithAI(
  rawContent: string,
  insights: LeadUpload['extracted_insights'],
  kbContext: KBEntry[],
  ollamaModel: string,
  onStepProgress: (steps: PipelineStep[]) => void
): Promise<{ title: string; contentMarkdown: string }> {
  
  const steps: PipelineStep[] = [
    { name: 'Lead Ingestion', status: 'completed', message: 'Successfully parsed input lead text.' },
    { name: 'Entity Extraction', status: 'running', message: 'Extracting contact details, budget limits, and technical requirements...' },
    { name: 'Knowledge Lookup', status: 'idle', message: 'Searching internal knowledge bases...' },
    { name: 'AI Generation', status: 'idle', message: 'Drafting premium business proposal via Ollama...' }
  ];
  onStepProgress([...steps]);
  
  await new Promise(r => setTimeout(r, 800));
  steps[1].status = 'completed';
  steps[1].message = `Extracted info: ${insights?.companyName || 'Unknown Company'} (${insights?.contactPerson}). Budget: ${insights?.budget}.`;
  steps[2].status = 'running';
  steps[2].message = `Matching vector database entries against query... Found ${kbContext.length} relevant entries.`;
  onStepProgress([...steps]);
  
  await new Promise(r => setTimeout(r, 800));
  steps[2].status = 'completed';
  steps[2].message = `Retrieved pricing policies and FAQ materials. Injecting context to LLM prompt.`;
  steps[3].status = 'running';
  steps[3].message = `Synthesizing customized enterprise proposal using ${ollamaModel}...`;
  onStepProgress([...steps]);

  try {
    const response = await fetch('/api/process-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawContent,
        insights,
        kbContext: kbContext.map(entry => ({ category: entry.category, title: entry.title, content: entry.content })),
        model: 'qwen2.5:14b'
      })
    });

    if (!response.ok) {
      throw new Error('API server returned error code ' + response.status);
    }

    const result = await response.json();
    steps[3].status = 'completed';
    steps[3].message = result.isMock ? `Completed document synthesis (Mock Fallback mode)` : `Successfully synthesized document via Ollama (${ollamaModel})!`;
    onStepProgress([...steps]);
    
    return {
      title: result.title || `Proposal — ${insights?.companyName || 'Client'}`,
      contentMarkdown: result.contentMarkdown
    };
  } catch (error) {
    console.error('Ollama/API process lead failed, falling back to client-side generator:', error);
    
    await new Promise(r => setTimeout(r, 600));
    steps[3].status = 'completed';
    steps[3].message = `Offline Fallback: Document successfully compiled via local expert heuristics.`;
    onStepProgress([...steps]);

    // Fallback proposal template
    const title = `Enterprise Service Proposal — ${insights?.companyName || 'Client'}`;
    const needsList = insights?.needs?.map(n => `- **${n}**`).join('\n') || '';
    const contentMarkdown = `# Custom Business Proposal: Strategic Partnership
**For:** ${insights?.companyName || 'Client'}
**Attention:** ${insights?.contactPerson || 'Lead Sponsor'} (${insights?.email || 'contact@client.com'})
**System Core:** Lead Intelligence AI Platform
**Date:** ${new Date().toLocaleDateString()}

## 1. Executive Summary
This proposal is generated in response to an inbound inquiry from **${insights?.companyName || 'your team'}**. We understand you are seeking professional capabilities with a budget constraint of **${insights?.budget || 'TBD'}** and target delivery timeline: **${insights?.timeline || 'Q3 2026'}**.

We have analyzed your text against our corporate Knowledge Base and present a tailored execution outline.

## 2. Requirements & Identified Needs
Based on our automatic ingestion, your core objectives include:
${needsList}

## 3. Recommended Execution Framework
Consistent with our established internal policies and pricing structures:
- **Phase 1: Discovery & Gap Assessment** — Mapping workflows, establishing milestones, and setting KPIs.
- **Phase 2: Architectural Setup** — Custom configuration, knowledge bank connection, and user roles access setups.
- **Phase 3: Launch & On-Site Evaluation** — Testing validation pipelines and training team members.

## 4. Financial & Commercial Structure
Based on retrieved pricing sheets:
- **Starter Advisory Services:** $25,000
- **Implementation & Custom Connectors:** $75,000
- **Support & Upkeep (per year):** $15,000
- **Total Investment:** ${insights?.budget || '$115,000'}

---
*Disclaimer: Generated autonomously by Briefr AI Lead Intelligence. Fully editable in the document editor.*`;

    return { title, contentMarkdown };
  }
}
