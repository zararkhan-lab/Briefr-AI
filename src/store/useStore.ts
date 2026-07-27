import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LeadUpload, KBEntry, GeneratedDocument, Feedback, AuditLog } from '../types';

interface AppState {
  currentUser: User | null;
  uploads: LeadUpload[];
  knowledgeBase: KBEntry[];
  generatedDocuments: GeneratedDocument[];
  feedbacks: Feedback[];
  auditLogs: AuditLog[];
  
  // Auth actions
  login: (email: string) => void;
  logout: () => void;
  
  // Upload actions
  addUpload: (upload: LeadUpload) => void;
  updateUploadStatus: (id: string, status: LeadUpload['status'], insights?: LeadUpload['extracted_insights']) => void;
  deleteUpload: (id: string) => void;
  
  // Knowledge Base actions
  addKBEntry: (entry: KBEntry) => void;
  updateKBEntry: (id: string, entry: Partial<KBEntry>) => void;
  deleteKBEntry: (id: string) => void;
  
  // Generated Document actions
  addDocument: (doc: GeneratedDocument) => void;
  updateDocumentContent: (id: string, markdown: string) => void;
  updateDocumentStatus: (id: string, status: GeneratedDocument['status']) => void;
  deleteDocument: (id: string) => void;
  
  // Feedback actions
  addFeedback: (feedback: Feedback) => void;
  
  // Audit log actions
  addAuditLog: (action: string, entityType: string, entityId: string, details?: any) => void;
}

// Pre-populated high-quality data
const initialKBEntries: KBEntry[] = [
  {
    id: 'kb-1',
    category: 'Pricing',
    title: 'Enterprise Software License Pricing Matrix 2026',
    content: `Briefr Lead Intelligence standard enterprise pricing levels:
- Starter Tier: $49/month. Includes 100 lead processing credits, basic extraction, and email support.
- Growth Tier: $199/month. Includes 1,000 lead processing credits, full Knowledge Base RAG integration, editable editors, and priority chat support.
- Enterprise Tier: Custom pricing (starting at $1,200/month). Unlimited processing, custom fine-tuning of Ollama/OpenAI models, dedicated security, custom API endpoints, and SLAs.
Professional Services: Custom integration is billed at $250/hour.`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), // 10 days ago
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  },
  {
    id: 'kb-2',
    category: 'Company Information',
    title: 'Briefr AI Core Capabilities & Pitch Deck',
    content: `Briefr AI is a next-generation Enterprise Lead Intelligence platform.
We automate lead enrichment and proposal generation by running incoming lead data (emails, call transcripts, PDFs) through a semantic search over the internal Knowledge Base, matching products, services, FAQs, and sales guidelines.
Then, a local Ollama or cloud-based LLM synthesizes a bespoke, structured sales proposal, meeting preparation guide, or opportunity briefing.`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString(),
  },
  {
    id: 'kb-3',
    category: 'Sales Guidelines',
    title: 'Enterprise Objection Handling Guide',
    content: `Common objections and approved responses:
1. Objection: "Too expensive."
   Response: Emphasize that Briefr saves an average of 14 hours per account executive per week, paying for itself within 2 lead generation runs. Show case studies on productivity.
2. Objection: "Data privacy / LLM security."
   Response: Clarify that Briefr supports 100% local hosting through private local Ollama LLMs and private vector store, meaning lead data never leaves the client's network.`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
  },
  {
    id: 'kb-4',
    category: 'FAQs',
    title: 'Customer Data Ingestion and Security FAQ',
    content: `Q: What files do we support for lead ingestion?
A: We support PDF, DOCX, TXT, direct manual email strings, and raw audio call transcripts.
Q: Can we run this fully on-prem?
A: Yes, we provide Docker images configured to connect to standard PostgreSQL databases and local Ollama instances (running Llama 3 or Mistral).`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
  }
];

const initialUploads: LeadUpload[] = [
  {
    id: 'up-1',
    filename: 'Inbound_Lead_Request_Microsoft.pdf',
    file_type: 'pdf',
    status: 'completed',
    original_size_bytes: 145000,
    raw_content: 'Request from Microsoft Redmond cloud infrastructure team. Looking for a vendor to support cloud migration advisory services. Expected timeline is Q3 2026. Approximate budget is $500,000. Contact is Jane Doe, lead architect at Microsoft Redmond.',
    extracted_insights: {
      companyName: 'Microsoft Redmond',
      contactPerson: 'Jane Doe',
      email: 'jane.doe@microsoft.com',
      phone: '+1 (425) 555-0199',
      budget: '$500,000',
      needs: ['Cloud migration advisory', 'Infrastructure optimization', 'Vendor evaluation'],
      timeline: 'Q3 2026',
      rawTextSummary: 'Lead Jane Doe requests cloud migration support for Q3 2026 with a budget of $500k.'
    },
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    processed_at: new Date(Date.now() - 1000 * 60 * 60 * 3 + 45 * 1000).toISOString(),
  },
  {
    id: 'up-2',
    filename: 'Email_Thread_Tesla_Motors.txt',
    file_type: 'txt',
    status: 'completed',
    original_size_bytes: 8400,
    raw_content: 'From: Elon Musk <elon@tesla.com>\nSubject: Full self driving software training servers\nWe need to procure custom rack cooling systems for our new D1 cluster. Budget is up to $2,000,000. Needs to be completed by November. Please send an proposal showing pricing matching standard pricing guidelines.',
    extracted_insights: {
      companyName: 'Tesla Motors',
      contactPerson: 'Elon Musk',
      email: 'elon@tesla.com',
      phone: '+1 (650) 555-0100',
      budget: '$2,000,000',
      needs: ['Custom rack cooling systems', 'D1 cluster hardware cooling', 'Fast delivery by November'],
      timeline: 'By November 2026',
      rawTextSummary: 'Tesla requires server rack cooling solutions by November. High budget ($2M) but strict timelines.'
    },
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    processed_at: new Date(Date.now() - 1000 * 60 * 60 * 24 + 30 * 1000).toISOString(),
  },
  {
    id: 'up-3',
    filename: 'Discovery_Call_Transcript_Stripe.docx',
    file_type: 'docx',
    status: 'completed',
    original_size_bytes: 284000,
    raw_content: 'John Collison from Stripe states they are looking for enterprise security compliance auditing. They need standard SOC2 gap analysis and ISO 27001 readiness training. Timeline is urgent, aiming to initiate next month. Budget is around $75,000.',
    extracted_insights: {
      companyName: 'Stripe Inc.',
      contactPerson: 'John Collison',
      email: 'john@stripe.com',
      phone: '+1 (415) 555-9201',
      budget: '$75,000',
      needs: ['SOC2 Gap Analysis', 'ISO 27001 readiness training', 'Urgent execution next month'],
      timeline: 'Next month',
      rawTextSummary: 'Stripe seeks compliance auditing support for SOC2/ISO27001 starting next month.'
    },
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    processed_at: new Date(Date.now() - 1000 * 60 * 60 * 48 + 50 * 1000).toISOString(),
  }
];

const initialDocuments: GeneratedDocument[] = [
  {
    id: 'doc-1',
    lead_upload_id: 'up-1',
    title: 'Cloud Migration Advisory Proposal — Microsoft Redmond',
    content_markdown: `# Enterprise Services Proposal: Cloud Migration Advisory
**Prepared for:** Jane Doe, Microsoft Redmond
**Prepared by:** Briefr Lead Intelligence AI
**Date:** June 7, 2026

## 1. Executive Summary
This proposal outlines Briefr AI's specialized migration advisory services customized for the Microsoft Redmond Cloud Infrastructure team. With a requested initiation in Q3 2026 and an allocated budget of $500,000, we propose a comprehensive, low-risk architectural framework designed to accelerate your cloud migration goals.

## 2. Scope of Work & Deliverables
Our engagement is structured into three distinct execution phases:
- **Phase 1: Readiness Assessment** — Detailed mapping of existing on-prem dependencies and technical debt.
- **Phase 2: Target Architecture Design** — Drafting hybrid-cloud structural layouts with automated failovers.
- **Phase 3: Migration Roadmap & Execution** — Agile scheduling, risk mitigation, and engineer onboarding.

## 3. Financial Proposal
Consistent with our Enterprise Tier guidelines:
- **Phase 1 Assessment:** $120,000
- **Phase 2 Architectural Design:** $180,000
- **Phase 3 Handover & Onboarding:** $200,000
- **Total Project Fee:** $500,000

## 4. Why Briefr AI
Our platform synthesizes historical internal knowledge to guarantee all documentation and timelines align with internal SOC2 compliance policies, security standards, and executive timelines.`,
    status: 'draft',
    version: 1,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3 + 120 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 3 + 120 * 1000).toISOString(),
  },
  {
    id: 'doc-2',
    lead_upload_id: 'up-2',
    title: 'D1 Cluster Server Rack Cooling Proposal — Tesla Motors',
    content_markdown: `# Specialized Proposal: D1 Cluster Rack Cooling Solutions
**Prepared for:** Elon Musk, Tesla Motors
**Prepared by:** Briefr Lead Intelligence AI
**Date:** June 6, 2026

## 1. Project Background
Tesla Motors requires custom rack cooling systems for the new D1 full self-driving software training server cluster. The project has a strict deadline for delivery by November 2026 and a budget ceiling of $2,000,000.

## 2. Proposed System Design
We propose our high-density **Liquid-to-Air Rack Cooling Block (Model Briefr Cool-9)**, capable of dispersing up to 80kW of thermal load per rack unit.
- **Quantity:** 40 custom cooling units.
- **Deployment SLA:** Delivery and commissioning completed at Tesla Giga-Factory by October 15, 2026, ahead of the November deadline.

## 3. Pricing & Budget Allocation
- **40 Cool-9 Liquid Cooled Racks:** $1,600,000 ($40,000/unit)
- **Logistics & Express Freight:** $150,000
- **Engineering, Installation & Testing:** $250,000
- **Total Pricing:** $2,000,000 (Fully inclusive of SLAs and warranty).`,
    status: 'reviewed',
    version: 2,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 + 100 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 + 600 * 1000).toISOString(),
  }
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: {
        id: 'usr-admin',
        email: 'admin@briefr.ai',
        full_name: 'Zarar Khan',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        role: 'admin',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      },
      uploads: initialUploads,
      knowledgeBase: initialKBEntries,
      generatedDocuments: initialDocuments,
      feedbacks: [],
      auditLogs: [
        {
          id: 'log-1',
          action: 'User Login',
          entity_type: 'users',
          entity_id: 'usr-admin',
          details: { ip: '127.0.0.1', agent: 'Mozilla/5.0' },
          created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        },
        {
          id: 'log-2',
          action: 'Generated Proposal',
          entity_type: 'generated_documents',
          entity_id: 'doc-1',
          details: { filename: 'Inbound_Lead_Request_Microsoft.pdf' },
          created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
        }
      ],

      login: (email: string) => {
        const newUser: User = {
          id: 'usr-' + Math.random().toString(36).substr(2, 9),
          email,
          full_name: email.split('@')[0].toUpperCase(),
          avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          role: 'admin', // default to admin for ease of test workspace
          created_at: new Date().toISOString(),
        };
        set({ currentUser: newUser });
        get().addAuditLog('User Login', 'users', newUser.id, { email });
      },

      logout: () => {
        const user = get().currentUser;
        if (user) {
          get().addAuditLog('User Logout', 'users', user.id);
        }
        set({ currentUser: null });
      },

      addUpload: (upload: LeadUpload) => {
        set((state) => ({
          uploads: [upload, ...state.uploads],
        }));
        get().addAuditLog('Create Upload', 'uploads', upload.id, { filename: upload.filename });
      },

      updateUploadStatus: (id: string, status: LeadUpload['status'], insights?: LeadUpload['extracted_insights']) => {
        set((state) => ({
          uploads: state.uploads.map((up) =>
            up.id === id
              ? {
                  ...up,
                  status,
                  ...(insights ? { extracted_insights: insights } : {}),
                  processed_at: status === 'completed' || status === 'failed' ? new Date().toISOString() : up.processed_at,
                }
              : up
          ),
        }));
        get().addAuditLog('Update Upload Status', 'uploads', id, { status });
      },

      deleteUpload: (id: string) => {
        set((state) => ({
          uploads: state.uploads.filter((up) => up.id !== id),
        }));
        get().addAuditLog('Delete Upload', 'uploads', id);
      },

      addKBEntry: (entry: KBEntry) => {
        set((state) => ({
          knowledgeBase: [entry, ...state.knowledgeBase],
        }));
        get().addAuditLog('Create KB Entry', 'knowledge_base', entry.id, { title: entry.title });
      },

      updateKBEntry: (id: string, updatedFields: Partial<KBEntry>) => {
        set((state) => ({
          knowledgeBase: state.knowledgeBase.map((entry) =>
            entry.id === id ? { ...entry, ...updatedFields, updated_at: new Date().toISOString() } : entry
          ),
        }));
        get().addAuditLog('Update KB Entry', 'knowledge_base', id, updatedFields);
      },

      deleteKBEntry: (id: string) => {
        set((state) => ({
          knowledgeBase: state.knowledgeBase.filter((entry) => entry.id !== id),
        }));
        get().addAuditLog('Delete KB Entry', 'knowledge_base', id);
      },

      addDocument: (doc: GeneratedDocument) => {
        set((state) => ({
          generatedDocuments: [doc, ...state.generatedDocuments],
        }));
        get().addAuditLog('Create Generated Document', 'generated_documents', doc.id, { title: doc.title });
      },

      updateDocumentContent: (id: string, markdown: string) => {
        set((state) => ({
          generatedDocuments: state.generatedDocuments.map((doc) =>
            doc.id === id
              ? {
                  ...doc,
                  content_markdown: markdown,
                  version: doc.version + 1,
                  updated_at: new Date().toISOString(),
                }
              : doc
          ),
        }));
        get().addAuditLog('Update Document Content', 'generated_documents', id);
      },

      updateDocumentStatus: (id: string, status: GeneratedDocument['status']) => {
        set((state) => ({
          generatedDocuments: state.generatedDocuments.map((doc) =>
            doc.id === id ? { ...doc, status, updated_at: new Date().toISOString() } : doc
          ),
        }));
        get().addAuditLog('Update Document Status', 'generated_documents', id, { status });
      },

      deleteDocument: (id: string) => {
        set((state) => ({
          generatedDocuments: state.generatedDocuments.filter((doc) => doc.id !== id),
        }));
        get().addAuditLog('Delete Document', 'generated_documents', id);
      },

      addFeedback: (feedback: Feedback) => {
        set((state) => ({
          feedbacks: [feedback, ...state.feedbacks],
        }));
        get().addAuditLog('Submit Feedback', 'feedback', feedback.id, { rating: feedback.rating });
      },

      addAuditLog: (action: string, entityType: string, entityId: string, details?: any) => {
        const user = get().currentUser;
        const newLog: AuditLog = {
          id: 'log-' + Math.random().toString(36).substr(2, 9),
          user_id: user?.id || undefined,
          action,
          entity_type: entityType,
          entity_id: entityId,
          details,
          created_at: new Date().toISOString(),
        };
        set((state) => ({
          auditLogs: [newLog, ...state.auditLogs],
        }));
      },
    }),
    {
      name: 'lead-intelligence-ai-store',
      partialize: (state) => ({
        currentUser: state.currentUser,
        uploads: state.uploads,
        knowledgeBase: state.knowledgeBase,
        generatedDocuments: state.generatedDocuments,
        feedbacks: state.feedbacks,
        auditLogs: state.auditLogs,
      }),
    }
  )
);
