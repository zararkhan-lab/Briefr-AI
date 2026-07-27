'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, UploadCloud, Database, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-36 pb-20 overflow-hidden bg-[#FAFAF8]">
      {/* Editorial Decorative Background Elements */}
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-gradient-to-br from-[#FF8B3D]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-200px] w-[500px] h-[500px] bg-gradient-to-tr from-[#FF6200]/3 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#ECECEC] text-xs font-semibold text-[#666666] mb-6 w-fit shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6200] animate-pulse" />
              <span>Ollama & Supabase Native Platform</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.08] font-bold tracking-tight text-[#111111] mb-6"
            >
              Turn Messy Lead Data Into   <span className="italic font-normal text-[#FF6200]"><h5>Actionable Business</h5></span> Intelligence
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[#666666] leading-relaxed mb-10 max-w-lg"
            >
              Automate customer profiling and customized proposal writing. Briefr AI parses inbound files, queries your secure internal knowledge base, and drafts structured proposals using local-first LLMs.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-row gap-4"
            >
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#FF6200] text-white text-sm font-semibold rounded-2xl hover:bg-[#FF8B3D] transition-all duration-300 shadow-md shadow-[#FF6200]/10"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#how-it-works"
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 bg-white border border-[#ECECEC] text-[#111111] text-sm font-semibold rounded-2xl hover:bg-[#FAFAF8] hover:border-[#D8D8D8] transition-all duration-300"
              >
                <Play size={14} className="fill-[#111111] stroke-[2]" />
                <span>Watch Video</span>
              </Link>
            </motion.div>
          </div>

          {/* Hero Graphic Mockup (Right 7 Cols) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[640px] aspect-[4/3] bg-white border border-[#ECECEC] rounded-3xl p-6 shadow-xl relative overflow-hidden"
            >
              {/* Top Browser Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC] mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]/20 border border-[#EF4444]/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/40" />
                  <div className="w-3 h-3 rounded-full bg-[#22C55E]/20 border border-[#22C55E]/40" />
                </div>
                <div className="px-4 py-1 rounded-md bg-[#FAFAF8] text-[10px] font-mono text-[#666666] border border-[#ECECEC]">
                  briefr-workspace.local/leads
                </div>
                <div className="w-6" />
              </div>

              {/* Inside Dashboard Mockup Grid */}
              <div className="grid grid-cols-12 gap-4 h-[calc(100%-48px)]">
                {/* Left Sidebar Mock */}
                <div className="col-span-3 border-r border-[#ECECEC] pr-3 flex flex-col gap-3">
                  <div className="w-full h-8 rounded-lg bg-[#FAFAF8] flex items-center px-2.5 gap-2 border border-[#ECECEC]">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FF6200]/10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF6200]" />
                    </div>
                    <span className="text-[10px] font-bold text-[#111111]">Microsoft Lead</span>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <div className="h-6 rounded-md bg-[#FAFAF8] flex items-center px-2 text-[9px] font-medium text-[#666666]">
                      Pipeline Node
                    </div>
                    <div className="h-6 rounded-md bg-[#FF6200]/5 flex items-center px-2 text-[9px] font-bold text-[#FF6200]">
                      Overview
                    </div>
                    <div className="h-6 rounded-md bg-transparent flex items-center px-2 text-[9px] font-medium text-[#666666]">
                      Knowledge Base
                    </div>
                    <div className="h-6 rounded-md bg-transparent flex items-center px-2 text-[9px] font-medium text-[#666666]">
                      Audit Logs
                    </div>
                  </div>
                </div>

                {/* Right Pipeline Visual Mock */}
                <div className="col-span-9 pl-1 flex flex-col gap-4 overflow-y-auto">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#111111]">Lead Ingestion Engine</h4>
                      <p className="text-[9px] text-[#666666]">Source: Inbound_Lead_Request_Microsoft.pdf</p>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] font-semibold">
                      Processed
                    </span>
                  </div>

                  {/* Flow pipeline steps */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="bg-[#FAFAF8] border border-[#ECECEC] rounded-xl p-2.5 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#111111]">
                        <UploadCloud size={11} className="text-[#FF6200]" />
                        <span>Parsed</span>
                      </div>
                      <div className="w-full h-1 bg-[#22C55E] rounded-full" />
                      <span className="text-[8px] text-[#666666]">28 lines of raw data parsed</span>
                    </div>

                    <div className="bg-[#FAFAF8] border border-[#ECECEC] rounded-xl p-2.5 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#111111]">
                        <Database size={11} className="text-[#FF6200]" />
                        <span>RAG Context</span>
                      </div>
                      <div className="w-full h-1 bg-[#22C55E] rounded-full" />
                      <span className="text-[8px] text-[#666666]">Pricing & SLA pages loaded</span>
                    </div>

                    <div className="bg-[#FF6200]/5 border border-[#FF6200]/10 rounded-xl p-2.5 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#FF6200]">
                        <Sparkles size={11} className="text-[#FF6200]" />
                        <span>Llama 3 Proposal</span>
                      </div>
                      <div className="w-full h-1 bg-[#FF6200]/30 rounded-full" />
                      <span className="text-[8px] text-[#FF6200]">Drafting proposal (100% locally)</span>
                    </div>
                  </div>

                  {/* Document Preview Box */}
                  <div className="border border-[#ECECEC] rounded-xl p-3 bg-[#FAFAF8] flex-1 flex flex-col gap-1.5 max-h-[140px] overflow-hidden">
                    <span className="text-[8px] uppercase tracking-wider text-[#666666] font-semibold">Generated Document Preview</span>
                    <div className="text-[9px] font-serif font-bold text-[#111111] border-b border-[#ECECEC] pb-1">
                      # Cloud Migration Advisory Proposal — Microsoft Redmond
                    </div>
                    <div className="space-y-1.5 text-[8px] text-[#666666] font-sans">
                      <p>**1. Executive Summary:** custom migration advisory services for Redmond infrastructure...</p>
                      <p>**2. Scope of Work:** Phase 1: Readiness Assessment; Phase 2: Design...</p>
                      <p>**3. Financials:** starter $120k, total project investment $500k...</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Local LLM Processing */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-24 left-[-16px] bg-white border border-[#ECECEC] rounded-xl p-3 flex items-center gap-3 shadow-lg z-10 hidden sm:flex"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200]">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="text-[9px] font-bold text-[#111111]">Ollama Integration</div>
                  <div className="text-[8px] text-[#666666]">Running qwen2.5:14b locally</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Database Status */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-[-12px] bg-white border border-[#ECECEC] rounded-xl p-3 flex items-center gap-3 shadow-lg z-10 hidden sm:flex"
              >
                <CheckCircle2 size={16} className="text-[#22C55E]" />
                <div>
                  <div className="text-[9px] font-bold text-[#111111]">Supabase Synced</div>
                  <div className="text-[8px] text-[#666666]">Audit logging enabled</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
