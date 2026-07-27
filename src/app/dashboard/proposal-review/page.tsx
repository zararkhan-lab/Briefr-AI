'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Download,
  Share2,
  FileText,
  MessageCircle,
  Link2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Copy,
  ExternalLink,
  FileDown,
} from 'lucide-react';

const LinkedInIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function ProposalReviewPage() {
  const router = useRouter();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeShareTooltip, setActiveShareTooltip] = useState('');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/proposal-content');
        if (!res.ok) {
          setError('Proposal content not found. Please re-run the pipeline.');
          setIsLoading(false);
          return;
        }
        const data = await res.json();
        setContent(data.content || '');
      } catch {
        setError('Failed to load proposal content.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, []);

  const handleDownloadDocx = () => {
    window.location.href = '/api/download-proposal';
  };

  const handleDownloadPdf = () => {
    // Print-to-PDF via the browser using the preview panel
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Proposal</title>
          <style>
            body { font-family: Georgia, serif; max-width: 800px; margin: 40px auto; padding: 0 40px; color: #111; line-height: 1.7; }
            h1 { font-size: 28px; border-bottom: 2px solid #FF6200; padding-bottom: 12px; }
            h2 { font-size: 20px; margin-top: 32px; color: #222; }
            h3 { font-size: 16px; color: #444; }
            p { margin: 12px 0; }
            pre { background: #f5f5f5; padding: 16px; border-radius: 8px; overflow: auto; font-size: 13px; }
            code { background: #f0f0f0; padding: 2px 5px; border-radius: 3px; font-size: 13px; }
            ul, ol { padding-left: 24px; }
            li { margin: 6px 0; }
            hr { border: none; border-top: 1px solid #eee; margin: 28px 0; }
          </style>
        </head>
        <body>${markdownToHtml(content)}</body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent('Check out this AI-generated proposal: ' + window.location.href);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleShareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const handleShareOther = () => {
    if (navigator.share) {
      navigator.share({
        title: 'AI-Generated Proposal',
        text: 'Review this AI-generated proposal from Lead Intelligence.',
        url: window.location.href,
      });
    } else {
      handleCopyLink();
    }
  };

  // Minimal markdown → HTML converter for preview
  const markdownToHtml = (md: string): string => {
    return md
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/^---$/gm, '<hr/>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(?!<[hul]|<\/[hul]|<hr)(.+)$/gm, '<p>$1</p>')
      .replace(/<p><\/p>/g, '');
  };

  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const estimatedPages = Math.max(1, Math.ceil(wordCount / 300));

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard/upload')}
            className="p-2 rounded-xl border border-[#ECECEC] bg-white text-[#666666] hover:text-[#111111] hover:bg-[#FAFAF8] transition-colors"
          >
            <ArrowLeft size={15} />
          </button>
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Proposal Ready</h1>
            <p className="text-sm text-[#666666] mt-0.5">
              Review, share, or download your AI-generated intelligence report.
            </p>
          </div>
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full">
          <CheckCircle2 size={13} className="text-[#22C55E]" />
          <span className="text-[11px] font-bold text-[#22C55E]">Pipeline Complete</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* ── LEFT: Document Preview ── */}
        <div className="lg:col-span-8 bg-white border border-[#ECECEC] rounded-[28px] shadow-sm overflow-hidden flex flex-col">

          {/* Preview Toolbar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#ECECEC] bg-[#FAFAF8]">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-[#FF6200]" />
              <span className="text-xs font-bold text-[#111111]">final_proposal.docx</span>
              {!isLoading && content && (
                <span className="text-[10px] text-[#666666] font-medium bg-[#ECECEC] px-2 py-0.5 rounded-full">
                  ~{estimatedPages} page{estimatedPages > 1 ? 's' : ''} · {wordCount.toLocaleString()} words
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-[#FF6200] flex items-center gap-1">
                <Sparkles size={10} /> AI Generated
              </span>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto max-h-[620px] p-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 gap-3">
                <div className="w-8 h-8 border-2 border-[#FF6200] border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-[#666666]">Loading proposal content…</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-64 gap-3">
                <FileText size={32} className="text-[#ECECEC]" />
                <p className="text-sm text-[#666666] text-center max-w-xs">{error}</p>
                <button
                  onClick={() => router.push('/dashboard/upload')}
                  className="mt-2 px-4 py-2 bg-[#FF6200] text-white rounded-xl text-xs font-bold hover:bg-[#FF8B3D] transition-colors"
                >
                  Back to Upload
                </button>
              </div>
            ) : (
              <div
                className="prose prose-sm max-w-none text-[#111111] leading-relaxed"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '14px',
                  lineHeight: '1.8',
                }}
                dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }}
              />
            )}
          </div>
        </div>

        {/* ── RIGHT: Actions Panel ── */}
        <div className="lg:col-span-4 space-y-4">

          {/* Download Card */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider flex items-center gap-1.5">
              <FileDown size={13} className="text-[#FF6200]" />
              Download
            </h3>

            <button
              onClick={handleDownloadDocx}
              className="w-full flex items-center gap-3 px-4 py-3.5 bg-[#FF6200] text-white rounded-xl font-bold text-sm hover:bg-[#FF8B3D] transition-colors group"
            >
              <Download size={16} />
              <div className="text-left flex-1">
                <div className="text-sm font-bold">Download .docx</div>
                <div className="text-[10px] opacity-75 font-normal">Microsoft Word format</div>
              </div>
              <ExternalLink size={13} className="opacity-60 group-hover:opacity-100" />
            </button>

            <button
              onClick={handleDownloadPdf}
              className="w-full flex items-center gap-3 px-4 py-3.5 bg-white border border-[#ECECEC] text-[#111111] rounded-xl font-bold text-sm hover:bg-[#FAFAF8] transition-colors group"
            >
              <FileText size={16} className="text-[#666666]" />
              <div className="text-left flex-1">
                <div className="text-sm font-bold">Export as PDF</div>
                <div className="text-[10px] text-[#666666] font-normal">Via browser print dialog</div>
              </div>
              <ExternalLink size={13} className="text-[#ECECEC] group-hover:text-[#666666]" />
            </button>
          </div>

          {/* Share Card */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider flex items-center gap-1.5">
              <Share2 size={13} className="text-[#FF6200]" />
              Share
            </h3>

            {/* WhatsApp */}
            <button
              onClick={handleShareWhatsApp}
              onMouseEnter={() => setActiveShareTooltip('whatsapp')}
              onMouseLeave={() => setActiveShareTooltip('')}
              className="w-full flex items-center gap-3 px-4 py-3 bg-[#25D366]/5 border border-[#25D366]/20 text-[#111111] rounded-xl text-sm font-bold hover:bg-[#25D366]/10 transition-colors group relative"
            >
              <div className="w-8 h-8 rounded-lg bg-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle size={15} className="text-white" />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">WhatsApp</div>
                <div className="text-[10px] text-[#666666] font-normal">Share via message</div>
              </div>
              {activeShareTooltip === 'whatsapp' && (
                <span className="absolute right-3 text-[10px] text-[#25D366] font-bold">Open →</span>
              )}
            </button>

            {/* LinkedIn */}
            <button
              onClick={handleShareLinkedIn}
              onMouseEnter={() => setActiveShareTooltip('linkedin')}
              onMouseLeave={() => setActiveShareTooltip('')}
              className="w-full flex items-center gap-3 px-4 py-3 bg-[#0A66C2]/5 border border-[#0A66C2]/20 text-[#111111] rounded-xl text-sm font-bold hover:bg-[#0A66C2]/10 transition-colors group relative"
            >
              <div className="w-8 h-8 rounded-lg bg-[#0A66C2] flex items-center justify-center shrink-0">
                <LinkedInIcon size={15} />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">LinkedIn</div>
                <div className="text-[10px] text-[#666666] font-normal">Post or send to network</div>
              </div>
              {activeShareTooltip === 'linkedin' && (
                <span className="absolute right-3 text-[10px] text-[#0A66C2] font-bold">Open →</span>
              )}
            </button>

            {/* More / Copy Link */}
            <button
              onClick={handleShareOther}
              className="w-full flex items-center gap-3 px-4 py-3 bg-[#FAFAF8] border border-[#ECECEC] text-[#111111] rounded-xl text-sm font-bold hover:bg-[#F0F0EE] transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-[#ECECEC] flex items-center justify-center shrink-0">
                {copiedLink ? <CheckCircle2 size={15} className="text-[#22C55E]" /> : <Link2 size={15} className="text-[#666666]" />}
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">{copiedLink ? 'Link Copied!' : 'Copy Link / More'}</div>
                <div className="text-[10px] text-[#666666] font-normal">
                  {copiedLink ? 'Paste anywhere to share' : 'Other apps or copy URL'}
                </div>
              </div>
            </button>
          </div>

          {/* Quick stats */}
          
          {/* Copy content button */}
          {!isLoading && content && (
            <button
              onClick={() => { navigator.clipboard.writeText(content); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[#ECECEC] bg-white text-[#666666] rounded-xl text-xs font-bold hover:bg-[#FAFAF8] hover:text-[#111111] transition-colors"
            >
              <Copy size={13} />
              Copy Raw Text to Clipboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
