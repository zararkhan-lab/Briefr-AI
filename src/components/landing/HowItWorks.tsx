'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Sparkles, Database, FileText, CheckSquare, BrainCircuit, ShieldCheck, Plus, Check } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: Step[] = [
    {
      title: '1. Upload Lead Information',
      description: 'Drag and drop PDFs, DOCX files, transcripts, or paste raw emails directly into the ingestion module.',
      icon: <UploadCloud size={18} />
    },
    {
      title: '2. Extract Key Insights',
      description: 'Our system identifies critical variables: contact names, budget limits, needs, and deadlines automatically.',
      icon: <Sparkles size={18} />
    },
    {
      title: '3. Retrieve Knowledge Base Context',
      description: 'Queries internal SOPs, FAQ lists, and product tables. Retreives custom details to contextually prepare document answers.',
      icon: <Database size={18} />
    },
    {
      title: '4. Generate Structured Business Document',
      description: 'Feeds insights and knowledge context into local Ollama models (Llama 3/Mistral) to draft a tailored proposal.',
      icon: <FileText size={18} />
    },
    {
      title: '5. Review and Edit',
      description: 'Make edits using our clean, Notion-style document editor. Change tracking and versions compile automatically.',
      icon: <CheckSquare size={18} />
    },
    {
      title: '6. Save and Learn',
      description: 'Submit document feedback. System logs adjustments to optimize subsequent proposal drafts and fine-tune local models.',
      icon: <BrainCircuit size={18} />
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-4">
            Simple workflow built for clarity
          </h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto">
            Our automated pipelines process data in seconds, ensuring your sales representatives have polished material instantly.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Premium Workspace Card */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              layout
              className="w-full max-w-[480px] bg-white border border-[#ECECEC] rounded-[32px] p-8 shadow-xl relative overflow-hidden"
            >
              {/* Card top border effect */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF6200] to-[#FF8B3D]" />

              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-[#111111]">Briefr Workspace</h3>
                  <p className="text-xs text-[#666666]">Production integration environment</p>
                </div>
                {/* Avatar Stack */}
                <div className="flex -space-x-2">
                  <img
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User 1"
                  />
                  <img
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User 2"
                  />
                  <div className="inline-block h-8 w-8 rounded-full bg-[#FAFAF8] border border-[#ECECEC] flex items-center justify-center text-[10px] font-bold text-[#666666] ring-2 ring-white">
                    +4
                  </div>
                </div>
              </div>

              {/* Connected Knowledge base list */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-3.5 bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200]">
                      <Database size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111111]">Vector Knowledge Base</div>
                      <div className="text-[10px] text-[#666666]">4 Category indices synced</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] font-medium flex items-center gap-1">
                    <Check size={10} className="stroke-[3]" /> Live
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                      <BrainCircuit size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111111]">Local Ollama Node</div>
                      <div className="text-[10px] text-[#666666]">Model: Llama 3 (8B)</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] font-medium flex items-center gap-1">
                    <Check size={10} className="stroke-[3]" /> Ready
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E]">
                      <ShieldCheck size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111111]">Supabase PostgreSQL</div>
                      <div className="text-[10px] text-[#666666]">Audit Logs & RLS Configured</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] font-medium flex items-center gap-1">
                    <Check size={10} className="stroke-[3]" /> Secured
                  </span>
                </div>
              </div>

              {/* Footer action */}
              <div className="flex items-center justify-between pt-6 border-t border-[#ECECEC]">
                <span className="text-xs font-semibold text-[#666666]">Workspace ID: li_ae_9281</span>
                <button className="flex items-center gap-1.5 px-3.5 py-1.5 border border-[#ECECEC] rounded-xl text-xs font-bold text-[#111111] hover:bg-[#FAFAF8] hover:border-[#D8D8D8] transition-colors">
                  <Plus size={12} />
                  <span>Add Integrations</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right: Animated Accordion */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.title}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl border transition-all duration-300 p-5 ${
                    isActive
                      ? 'bg-white border-[#ECECEC] shadow-md'
                      : 'bg-transparent border-transparent hover:bg-white/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-9.5 h-9.5 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#FF6200] to-[#FF8B3D] text-white shadow-sm shadow-[#FF6200]/20'
                          : 'bg-white border border-[#ECECEC] text-[#666666]'
                      }`}
                    >
                      {step.icon}
                    </div>
                    <h4
                      className={`text-base font-bold transition-colors duration-300 ${
                        isActive ? 'text-[#FF6200]' : 'text-[#111111]'
                      }`}
                    >
                      {step.title}
                    </h4>
                  </div>
                  
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-[#666666] leading-relaxed pl-[54px] pt-3">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
