'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { UploadCloud, FileText, Database, ShieldCheck, ArrowRight, UserCheck, MessageSquare } from 'lucide-react';

export default function DashboardPage() {
  const uploads = useStore((state) => state.uploads);
  const kbEntries = useStore((state) => state.knowledgeBase);
  const documents = useStore((state) => state.generatedDocuments);
  const auditLogs = useStore((state) => state.auditLogs);

  // Statistics calculations
  const totalUploads = uploads.length;
  const completedUploads = uploads.filter((u) => u.status === 'completed').length;
  const processingUploads = uploads.filter((u) => u.status === 'parsing' || u.status === 'extracting').length;
  const totalDocuments = documents.length;
  const totalKB = kbEntries.length;
  const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

  return (
    <div className="space-y-8">
      {/* Header Grid */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Workspace Overview</h1>
          <p className="text-sm text-[#666666] mt-1">Real-time status of lead processing, proposal compile status, and data vectors.</p>
        </div>
        <Link
          href="/dashboard/upload"
          className="group inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FF6200] text-white text-xs font-bold rounded-xl hover:bg-[#FF8B3D] transition-colors shadow-sm"
        >
          <span>Ingest New Lead</span>
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Analytics Widget Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1: Uploads */}
        <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider">Total Ingestions</span>
            <div className="w-8 h-8 rounded-lg bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200]">
              <UploadCloud size={15} />
            </div>
          </div>
          <div>
            <span className="text-2xl font-serif font-black text-[#111111]">{totalUploads}</span>
            <div className="flex items-center gap-2 mt-1 text-[10px] font-semibold text-[#666666]">
              <span className="text-[#22C55E]">{completedUploads} completed</span>
              {processingUploads > 0 && <span className="text-amber-500 animate-pulse">• {processingUploads} parsing</span>}
            </div>
          </div>
        </div>

        {/* Card 2: Generated Proposals */}
        <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider">Compiled Proposals</span>
            <div className="w-8 h-8 rounded-lg bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200]">
              <FileText size={15} />
            </div>
          </div>
          <div>
            <span className="text-2xl font-serif font-black text-[#111111]">{totalDocuments}</span>
            <p className="text-[10px] font-semibold text-[#666666] mt-1">Ready for custom editorial edits</p>
          </div>
        </div>

        {/* Card 3: KB entries */}
        <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider">Knowledge Base Cards</span>
            <div className="w-8 h-8 rounded-lg bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200]">
              <Database size={15} />
            </div>
          </div>
          <div>
            <span className="text-2xl font-serif font-black text-[#111111]">{totalKB}</span>
            <p className="text-[10px] font-semibold text-[#666666] mt-1">Indices connected to vector pipeline</p>
          </div>
        </div>

        {/* Card 4: Auditing security status */}
        <div className="bg-white border border-[#ECECEC] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider">Database Security</span>
            <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E]">
              <ShieldCheck size={15} />
            </div>
          </div>
          <div>
            <span className="text-2xl font-serif font-black text-[#111111]">Secured</span>
            <p className="text-[10px] font-semibold text-[#22C55E] mt-1">Supabase RLS active & logged</p>
          </div>
        </div>

      </div>

      {/* Main Grid: Left Upload list (8cols), Right activity logs (4cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent uploads */}
        <div className="lg:col-span-8 bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC] mb-6">
              <div>
                <h3 className="text-sm font-bold text-[#111111]">Recent Lead Ingestions</h3>
                <p className="text-[10px] text-[#666666]">Most recent documents uploaded for parsing</p>
              </div>
              <Link href="/dashboard/upload" className="text-xs font-bold text-[#FF6200] hover:text-[#FF8B3D] transition-colors flex items-center gap-1">
                <span>View all</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            {totalUploads === 0 ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <UploadCloud size={32} className="text-[#666666]/30 mb-3" />
                <span className="text-xs font-bold text-[#666666]">No leads uploaded yet</span>
                <Link href="/dashboard/upload" className="text-xs font-bold text-[#FF6200] hover:underline mt-2">
                  Ingest your first file
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {uploads.slice(0, 4).map((up) => (
                  <div key={up.id} className="p-4 bg-[#FAFAF8] border border-[#ECECEC] rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8.5 h-8.5 rounded-lg bg-white border border-[#ECECEC] flex items-center justify-center text-[#FF6200] shadow-sm">
                        <UploadCloud size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111111] max-w-[280px] truncate">{up.filename}</div>
                        <div className="flex items-center gap-2 mt-0.5 text-[9px] font-semibold text-[#666666]">
                          <span className="uppercase">{up.file_type}</span>
                          <span>•</span>
                          <span>{(up.original_size_bytes ? (up.original_size_bytes / 1024).toFixed(1) : 0)} KB</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Extraction Insight Tag */}
                      {up.extracted_insights?.companyName && (
                        <span className="text-[9px] px-2 py-0.5 rounded-md bg-white border border-[#ECECEC] text-[#111111] font-bold">
                          {up.extracted_insights.companyName}
                        </span>
                      )}

                      {/* Status */}
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full border font-bold uppercase ${
                          up.status === 'completed'
                            ? 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20'
                            : up.status === 'failed'
                            ? 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/20'
                            : 'text-amber-500 bg-amber-500/10 border-amber-500/20 animate-pulse'
                        }`}
                      >
                        {up.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Activity Feed */}
        <div className="lg:col-span-4 bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[#ECECEC] mb-6">
              <h3 className="text-sm font-bold text-[#111111]">Audit Security Logs</h3>
              <p className="text-[10px] text-[#666666]">Latest workspace database actions</p>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex gap-3 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF6200] mt-1.5 shrink-0" />
                  <div>
                    <div className="font-bold text-[#111111]">{log.action}</div>
                    <div className="text-[9px] text-[#666666] font-semibold mt-0.5">
                      Entity: <span className="text-[#111111] font-mono">{log.entity_type}</span>
                    </div>
                    {log.details && (
                      <pre className="text-[8px] bg-[#FAFAF8] border border-[#ECECEC] rounded p-1.5 mt-1 font-mono text-[#666666] overflow-x-auto">
                        {JSON.stringify(log.details)}
                      </pre>
                    )}
                    <span className="text-[8px] font-mono text-[#666666] block mt-1">
   {log.created_at.slice(11, 19)}
</span>
                                      </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
