'use client';

import { motion } from 'framer-motion';
import { UploadCloud, Search, FileEdit, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function FeatureGrid() {
  const features: Feature[] = [
    {
      title: 'AI Lead Extraction',
      description: 'Automatically parse and extract contact names, timelines, budget boundaries, and requirements from unstructured lead files.',
      icon: <UploadCloud size={22} className="text-[#FF6200]" />
    },
    {
      title: 'Knowledge Base Search',
      description: 'Leverage vector indexing to match lead requests with relevant service sheets, SLA contracts, policy FAQs, and pricing plans.',
      icon: <Search size={22} className="text-[#FF6200]" />
    },
    {
      title: 'Document Generation',
      description: 'Synthesize highly professional, structured sales proposals or briefs using local Ollama models, customized instantly.',
      icon: <FileEdit size={22} className="text-[#FF6200]" />
    },
    {
      title: 'Editable Outputs',
      description: 'Refine and customize generated drafts inside our Notion-style rich text workspace, with history log compilations.',
      icon: <CheckCircle2 size={22} className="text-[#FF6200]" />
    },
    {
      title: 'Feedback Learning',
      description: 'Track original AI outputs against final user editions to feed adjustments back into local model tuning and prompts.',
      icon: <RefreshCw size={22} className="text-[#FF6200]" />
    },
    {
      title: 'Enterprise Security',
      description: 'Keep client lists private. Host your pipeline locally using local LLMs. Data stays secured behind Supabase role policies.',
      icon: <ShieldCheck size={22} className="text-[#FF6200]" />
    }
  ];

  return (
    <section id="features" className="py-24 bg-white border-y border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-4">
            Engineered for premium performance
          </h2>
          <p className="text-lg text-[#666666] max-w-xl mx-auto">
            Everything your agency or sales enterprise needs to accelerate inbound client communications and drafting workflows.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-[#FAFAF8] border border-[#ECECEC] rounded-3xl p-8 transition-all duration-300 hover:shadow-md group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#ECECEC] flex items-center justify-center mb-6 shadow-sm group-hover:border-[#FF8B3D] transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-[#111111] mb-3 group-hover:text-[#FF6200] transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
