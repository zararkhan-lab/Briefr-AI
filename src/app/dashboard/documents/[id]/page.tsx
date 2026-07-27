'use client';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph } from 'docx';
import { saveAs } from 'file-saver';
import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import {
  FileText,
  Save,
  CheckCircle2,
  Download,
  Share2,
  Trash2,
  Sparkles,
  Calendar,
  Star,
  RefreshCw,
  Eye,
  Edit,
  CornerDownRight,
  Database
} from 'lucide-react';

export default function DocumentEditorPage() {
  const params = useParams();
  const router = useRouter();
  const docId = params.id as string;

  const document = useStore((state) => state.generatedDocuments.find((d) => d.id === docId));
  const updateDocumentContent = useStore((state) => state.updateDocumentContent);
  const updateDocumentStatus = useStore((state) => state.updateDocumentStatus);
  const addFeedback = useStore((state) => state.addFeedback);
  const uploads = useStore((state) => state.uploads);

  // States
  const [editorText, setEditorText] = useState('');
  const [documentTitle, setDocumentTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'synced' | 'dirty' | 'saving'>('synced');
  
  // Feedback states
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Auto-save timer ref
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync state with store on load
  useEffect(() => {
    if (document) {
      setEditorText(document.content_markdown);
      setDocumentTitle(document.title);
    }
  }, [document]);

  if (!document) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-lg font-bold text-[#111111]">Proposal Not Found</h2>
        <button onClick={() => router.push('/dashboard/documents')} className="text-xs font-bold text-[#FF6200] mt-2 underline">
          Return to Catalog
        </button>
      </div>
    );
  }

  // Get upload link metadata
  const linkedUpload = uploads.find((u) => u.id === document.lead_upload_id);

  // Trigger manual save
  const handleSave = () => {
    setIsSaving(true);
    setSaveStatus('saving');
    
    // Simulating database write
    setTimeout(() => {
      updateDocumentContent(docId, editorText);
      setIsSaving(false);
      setSaveStatus('synced');
    }, 800);
  };

  // Auto-save simulation
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setEditorText(val);
    setSaveStatus('dirty');

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      setSaveStatus('saving');
      updateDocumentContent(docId, val);
      setSaveStatus('synced');
    }, 1500); // Autosave after 1.5s idle
  };

  // Submit Feedback to learning store
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFeedback({
      id: 'fb-' + Math.random().toString(36).substr(2, 9),
      document_id: docId,
      original_content: document.content_markdown,
      edited_content: editorText,
      rating: feedbackRating,
      notes: feedbackNotes,
      created_at: new Date().toISOString()
    });
    setFeedbackSubmitted(true);
    setTimeout(() => setFeedbackSubmitted(false), 3000);
  };

 const handleExport = async (
  format: 'pdf' | 'docx'
) => {
  try {

    if (format === 'pdf') {

      const pdf = new jsPDF();

      const lines =
        pdf.splitTextToSize(
          editorText,
          180
        );

      pdf.text(
        lines,
        15,
        20
      );

      pdf.save(
        `${documentTitle.replace(/\s+/g, '_')}_v${document.version}.pdf`
      );

    } else {

      const doc = new Document({
        sections: [
          {
            children: [
              new Paragraph(editorText)
            ]
          }
        ]
      });

      const blob =
        await Packer.toBlob(doc);

      saveAs(
        blob,
        `${documentTitle.replace(/\s+/g, '_')}_v${document.version}.docx`
      );
    }

    useStore
      .getState()
      .addAuditLog(
        'Export Document',
        'generated_documents',
        docId,
        { format }
      );

    updateDocumentStatus(
      docId,
      'exported'
    );

  } catch (error) {

    console.error(
      'Export failed:',
      error
    );

    alert(
      'Export failed. Check console.'
    );
  }
};
const shareProposal = (platform: string) => {
  const url = window.location.href;

  if (platform === 'whatsapp') {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(url)}`,
      '_blank'
    );
  }

  if (platform === 'linkedin') {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank'
    );
  }

  if (platform === 'copy') {
    navigator.clipboard.writeText(url);
    alert('Link copied!');
  }
};

  // Simple Markdown parser for live review window
  const renderMarkdown = (markdown: string) => {
    // Split blocks and map paragraphs, tables, lists
    const lines = markdown.split('\n');
    let insideTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];

    return lines.map((line, idx) => {
      // 1. Headers
      if (line.startsWith('# ')) {
        return <h1 key={idx}>{line.substring(2)}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx}>{line.substring(3)}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx}>{line.substring(4)}</h3>;
      }

      // 2. Bold/Muted text
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={idx}><strong>{line.replace(/\*\*/g, '')}</strong></p>;
      }

      // 3. Lists
      if (line.startsWith('- ')) {
        return <li key={idx}>{line.substring(2)}</li>;
      }

      // 4. Table check
      if (line.startsWith('|')) {
        const parts = line.split('|').map(p => p.trim()).filter(p => p);
        if (line.includes('---')) {
          return null; // separator
        }
        if (!insideTable) {
          // Render row text simply
          return (
            <div key={idx} className="flex gap-4 p-2 bg-[#FAFAF8] border border-[#ECECEC] rounded-lg my-1 text-xs">
              {parts.map((part, pIdx) => <span key={pIdx} className="font-bold">{part}</span>)}
            </div>
          );
        }
      }

      // 5. Default paragraphs
      if (line.trim() === '') return <div key={idx} className="h-2" />;
      return <p key={idx}>{line}</p>;
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#ECECEC] pb-5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666]">Notion Document Workspace</span>
          <h1 className="font-serif text-2xl font-bold text-[#111111] mt-1">{documentTitle}</h1>
        </div>

        {/* Sync Status & Download Buttons */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[#666666]">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="font-semibold">
              {saveStatus === 'synced' ? 'Synced to LocalStorage' : saveStatus === 'saving' ? 'Auto-saving...' : 'Unsaved changes'}
            </span>
          </div>

          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center gap-1 px-3.5 py-2 bg-[#FAFAF8] border border-[#ECECEC] text-xs font-bold rounded-xl hover:bg-white transition-colors"
          >
            <Download size={13} />
            <span>PDF Export</span>
          </button>

          <button
            onClick={() => handleExport('docx')}
            className="flex items-center gap-1 px-3.5 py-2 bg-[#FAFAF8] border border-[#ECECEC] text-xs font-bold rounded-xl hover:bg-white transition-colors"
          >
            <Download size={13} />
            <span>DOCX Export</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1 px-4 py-2 bg-[#FF6200] text-white text-xs font-bold rounded-xl hover:bg-[#FF8B3D] transition-colors disabled:opacity-50"
          >
            <Save size={13} />
            <span>Save Draft</span>
          </button>
          <div className="relative">
  <button
    onClick={() => setShareOpen(!shareOpen)}
    className="flex items-center gap-1 px-4 py-2 border border-[#ECECEC] rounded-xl text-xs font-bold"
  >
    <Share2 size={13} />
    <span>Share</span>
  </button>

  {shareOpen && (
    <div className="absolute right-0 top-12 w-48 bg-white border border-[#ECECEC] rounded-xl shadow-lg z-50">

      <button
        onClick={() => shareProposal('whatsapp')}
        className="block w-full text-left px-4 py-3 hover:bg-[#FAFAF8]"
      >
        WhatsApp
      </button>

      <button
        onClick={() => shareProposal('linkedin')}
        className="block w-full text-left px-4 py-3 hover:bg-[#FAFAF8]"
      >
        LinkedIn
      </button>

      <button
        onClick={() => shareProposal('copy')}
        className="block w-full text-left px-4 py-3 hover:bg-[#FAFAF8]"
      >
        Copy Link
      </button>

    </div>
  )}
</div>
        </div>
      </div>

      {/* Editor Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        

        {/* Middle: Editorial Live Preview (3 Cols or merged) - Let's do 3 cols preview and 3 cols info */}
        <div className="lg:col-span-8 bg-white border border-[#ECECEC] rounded-[24px] p-8 shadow-sm flex flex-col min-h-[800px] overflow-y-auto">
          <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider flex items-center gap-1.5 border-b border-[#ECECEC] pb-3 mb-4">
            <Eye size={12} className="text-[#FF6200]" /> Editorial Preview
          </span>
          <div className="notion-editor flex-1 text-xs select-none">
            {renderMarkdown(editorText)}
          </div>
        </div>

        {/* Right Sidebar: Context & Feedback (3 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Metadata Panel */}
          {linkedUpload && (
            <div className="bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-[#111111] border-b border-[#ECECEC] pb-2 uppercase tracking-wider">
                Ingestion Details
              </h3>
              
              <div className="space-y-3 text-xs leading-normal">
                <div>
                  <span className="text-[10px] font-bold text-[#666666] block">CLIENT COMPANY</span>
                  <span className="font-bold text-[#111111]">{linkedUpload.extracted_insights?.companyName || 'Not identified'}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#666666] block">CONTACT SPONSOR</span>
                  <span className="font-semibold text-[#111111]">{linkedUpload.extracted_insights?.contactPerson || 'Not identified'}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#666666] block">BUDGET BOUNDARY</span>
                  <span className="font-bold text-[#FF6200]">{linkedUpload.extracted_insights?.budget || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#666666] block">TARGET TIMELINE</span>
                  <span className="font-semibold text-[#111111]">{linkedUpload.extracted_insights?.timeline || 'Not specified'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Feedback & Learning form */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-1 border-b border-[#ECECEC] pb-2">
              <Sparkles size={14} className="text-[#FF6200]" />
              <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                Feedback Learning
              </h3>
            </div>

            {feedbackSubmitted ? (
              <div className="p-3.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 text-[10px] font-bold text-[#22C55E] text-center">
                Feedback saved! Platform logs differences to optimize future proposal templates.
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                {/* Star Rating */}
                <div>
                  <label className="block text-[10px] font-bold text-[#666666] uppercase tracking-wider mb-1.5">
                    Proposal Quality Rating
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFeedbackRating(star)}
                        className="p-1.5 hover:scale-105 transition-transform"
                      >
                        <Star
                          size={18}
                          className={star <= feedbackRating ? 'fill-[#F59E0B] stroke-[#F59E0B]' : 'text-[#ECECEC]'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback notes */}
                <div>
                  <label className="block text-[10px] font-bold text-[#666666] uppercase tracking-wider mb-1.5">
                    Feedback Notes
                  </label>
                  <textarea
                    rows={3}
                    value={feedbackNotes}
                    onChange={(e) => setFeedbackNotes(e.target.value)}
                    placeholder="e.g. adjust pricing tier calculations or highlight SOC2 parameters higher..."
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-3.5 py-2 text-xs text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-[11px] font-bold rounded-xl transition-colors shadow-sm"
                >
                  Save & Optimize Pipeline
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
