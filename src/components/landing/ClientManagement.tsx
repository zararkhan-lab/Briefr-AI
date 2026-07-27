'use client';

import { motion } from 'framer-motion';
import { Calendar, MessageSquare, ArrowUpRight, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ClientManagement() {
  const clients = [
    {
      name: 'Microsoft Redmond',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'Generating Proposal',
      statusColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      value: '$500,000',
      date: 'Q3 2026 Engagement',
      summary: 'Architect Jane Doe requested cloud migration advisory. Matched internal security FAQs. Model qwen2.5:14b currently generating draft 1.1.'
    },
    {
      name: 'Tesla Motors',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      status: 'Review Complete',
      statusColor: 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20',
      value: '$2,000,000',
      date: 'Urgent Delivery Oct',
      summary: 'FSD Server cooling request. Matched model Cool-9 price sheet. Liquid cooling specifications proposal reviewed and ready for client sign-off.'
    }
  ];

  return (
    <section className="py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Text Description */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#ECECEC] text-xs font-semibold text-[#666666] mb-6 shadow-sm">
              <Sparkles size={12} className="text-[#FF6200]" />
              <span>Full Pipeline Transparency</span>
            </div>
            
            <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-6">
              Sophisticated client profiles, at a glance
            </h2>
            
            <p className="text-base text-[#666666] leading-relaxed mb-8">
              Briefr consolidates lead variables, file uploads, historical email correspondences, and generated proposals into single, clean client records.
            </p>

            <ul className="space-y-4">
              {[
                'Centralized client data dashboard',
                'Contextual AI summaries of transcripts',
                'Status tracking from ingestion to proposal delivery',
                'Opportunity pipeline value charts'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[#111111]">
                  <CheckCircle2 size={16} className="text-[#FF6200]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Editorial Dashboard Visualization */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full max-w-[620px] mx-auto lg:mr-0">
            {clients.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white border border-[#ECECEC] rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Client header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC] mb-4">
                  <div className="flex items-center gap-3.5">
                    <img src={client.avatar} alt={client.name} className="w-11 h-11 rounded-full object-cover border border-[#ECECEC]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111111]">{client.name}</h3>
                      <span className="text-[10px] text-[#666666] flex items-center gap-1 mt-0.5">
                        <Calendar size={11} />
                        {client.date}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold ${client.statusColor}`}>
                      {client.status}
                    </span>
                    <span className="text-xs font-bold text-[#FF6200]">{client.value}</span>
                  </div>
                </div>

                {/* AI Summary Block */}
                <div className="bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#111111]">
                    <MessageSquare size={13} className="text-[#FF6200]" />
                    <span>AI Ingestion Summary</span>
                  </div>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {client.summary}
                  </p>
                </div>

                {/* Action Trigger */}
                <div className="flex items-center justify-between mt-4 pt-1">
                  <span className="text-[10px] text-[#666666] font-mono">Owner: AE Team Red</span>
                  <button className="flex items-center gap-1 text-[11px] font-bold text-[#FF6200] hover:text-[#FF8B3D] transition-colors">
                    <span>Open Workspace</span>
                    <ArrowUpRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
