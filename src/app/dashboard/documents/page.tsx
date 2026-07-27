'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { FileText, ArrowRight, Eye, Edit3, Trash2, Calendar, FileDown, Clock } from 'lucide-react';

export default function DocumentsPage() {
  const documents = useStore((state) => state.generatedDocuments);
  const deleteDocument = useStore((state) => state.deleteDocument);
  const uploads = useStore((state) => state.uploads);
  const [filter, setFilter] = useState<'all' | 'draft' | 'reviewed' | 'exported'>('all');

  const filteredDocs = documents.filter((doc) => {
    if (filter === 'all') return true;
    return doc.status === filter;
  });

  const getUploadName = (uploadId: string) => {
    const upload = uploads.find((u) => u.id === uploadId);
    return upload ? upload.filename : 'Manual Input Ingestion';
  };

  const getRelativeTime = (isoString: string) => {
    const diffMs = Date.now() - new Date(isoString).getTime();
    const diffMins = Math.floor(diffMs / 1000 / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Generated Proposals</h1>
          <p className="text-sm text-[#666666] mt-1">Review, refine, and export compiled sales materials and business briefs.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 border-b border-[#ECECEC] pb-3">
        {(['all', 'draft', 'reviewed', 'exported'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all capitalize ${
              filter === status ? 'bg-[#FF6200]/5 text-[#FF6200]' : 'text-[#666666] hover:text-[#111111]'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Documents Grid */}
      {filteredDocs.length === 0 ? (
        <div className="bg-white border border-[#ECECEC] rounded-[32px] py-16 text-center flex flex-col items-center justify-center shadow-sm">
          <FileText size={42} className="text-[#666666]/30 mb-3" />
          <h3 className="text-sm font-bold text-[#111111]">No proposals found</h3>
          <p className="text-xs text-[#666666] max-w-xs mt-1">
            {filter === 'all'
              ? 'Compile new proposals by uploading lead data.'
              : `No proposals matched status "${filter}".`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="bg-white border border-[#ECECEC] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded-full border font-bold uppercase ${
                      doc.status === 'draft'
                        ? 'text-[#FF6200] bg-[#FF6200]/5 border-[#FF6200]/10'
                        : doc.status === 'reviewed'
                        ? 'text-indigo-500 bg-indigo-500/5 border-indigo-500/10'
                        : 'text-[#22C55E] bg-[#22C55E]/5 border-[#22C55E]/10'
                    }`}
                  >
                    {doc.status}
                  </span>
                  
                  <span className="text-[10px] font-mono text-[#666666] flex items-center gap-1">
                    <Clock size={11} />
                    {getRelativeTime(doc.updated_at)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-bold text-[#111111] leading-tight mb-2 truncate-2-lines">
                  {doc.title}
                </h3>
                
                {/* Source File */}
                <span className="text-[10px] font-mono text-[#666666] block truncate">
                  Source: {getUploadName(doc.lead_upload_id)}
                </span>
                
                {/* Version badge */}
                <span className="text-[9px] font-semibold text-[#666666] bg-[#FAFAF8] border border-[#ECECEC] rounded px-1.5 py-0.5 mt-2.5 inline-block">
                  v{doc.version}
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-between border-t border-[#ECECEC] pt-4 mt-6">
                <button
                  onClick={() => deleteDocument(doc.id)}
                  className="p-2 text-[#666666] hover:text-[#EF4444] rounded-lg hover:bg-[#EF4444]/5 transition-colors"
                  title="Delete Document"
                >
                  <Trash2 size={15} />
                </button>
                
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/documents/${doc.id}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-[#ECECEC] rounded-xl text-xs font-bold text-[#111111] hover:bg-[#FAFAF8] transition-colors"
                  >
                    <Edit3 size={13} />
                    <span>Edit Notion-Style</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
