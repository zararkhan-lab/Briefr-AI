'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, FileText, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function Metrics() {
  return (
    <section className="py-24 bg-white border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-4">
            Measure operational speed improvements
          </h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto">
            Analyze turnaround times, accuracy gains, and pipeline value increases within a premium analytical dashboard.
          </p>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Growth Chart (8 Columns) */}
          <div className="lg:col-span-8 bg-[#FAFAF8] border border-[#ECECEC] rounded-3xl p-8 shadow-sm flex flex-col justify-between min-h-[380px]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-[#111111] flex items-center gap-2">
                  <TrendingUp size={16} className="text-[#FF6200]" />
                  <span>Pipeline Value Generated</span>
                </h3>
                <p className="text-xs text-[#666666]">Monthly pipeline acceleration value</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF6200]" />
                  <span className="text-[11px] font-bold text-[#111111]">With Briefr</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D8]" />
                  <span className="text-[11px] font-semibold text-[#666666]">Manual Drafts</span>
                </div>
              </div>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="flex-1 w-full h-44 relative flex items-end">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 600 150">
                {/* Grid Lines */}
                <line x1="0" y1="30" x2="600" y2="30" stroke="#ECECEC" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="80" x2="600" y2="80" stroke="#ECECEC" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="130" x2="600" y2="130" stroke="#ECECEC" strokeWidth="1" />

                {/* Manual line path (grey) */}
                <path
                  d="M 10 130 Q 150 120 300 110 T 590 100"
                  fill="none"
                  stroke="#D8D8D8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Briefr line path (orange gradient) */}
                <path
                  d="M 10 125 Q 150 90 300 55 T 590 15"
                  fill="none"
                  stroke="url(#orange-grad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Fill area below Briefr path */}
                <path
                  d="M 10 125 Q 150 90 300 55 T 590 15 L 590 130 L 10 130 Z"
                  fill="url(#orange-fade)"
                  opacity="0.06"
                />

                <defs>
                  <linearGradient id="orange-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FF6200" />
                    <stop offset="100%" stopColor="#FF8B3D" />
                  </linearGradient>
                  <linearGradient id="orange-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6200" />
                    <stop offset="100%" stopColor="#FAFAF8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Months labels */}
            <div className="flex justify-between items-center text-[10px] font-mono text-[#666666] pt-4 border-t border-[#ECECEC] mt-4">
              <span>JAN</span>
              <span>FEB</span>
              <span>MAR</span>
              <span>APR</span>
              <span>MAY</span>
              <span>JUN</span>
            </div>
          </div>

          {/* Right: Quick Stats (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Stat Card 1 */}
            <div className="bg-[#FAFAF8] border border-[#ECECEC] rounded-3xl p-6 shadow-sm flex flex-col justify-between flex-1">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#FF6200] shadow-sm">
                  <Clock size={16} />
                </div>
                <span className="text-[10px] font-bold text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/20 px-2 py-0.5 rounded-full">
                  -94% time
                </span>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-serif font-black text-[#111111]">1.2 mins</span>
                <h4 className="text-xs font-bold text-[#111111] mt-1">Proposal Synthesis Time</h4>
                <p className="text-[11px] text-[#666666] mt-0.5">Average parsing to document compile duration</p>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="bg-[#FAFAF8] border border-[#ECECEC] rounded-3xl p-6 shadow-sm flex flex-col justify-between flex-1">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#FF6200] shadow-sm">
                  <FileText size={16} />
                </div>
                <span className="text-[10px] font-bold text-indigo-500 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  Llama 3 (8B)
                </span>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-serif font-black text-[#111111]">98.4%</span>
                <h4 className="text-xs font-bold text-[#111111] mt-1">Ingestion Parsing Accuracy</h4>
                <p className="text-[11px] text-[#666666] mt-0.5">Correct extraction of budget, client & needs variables</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
