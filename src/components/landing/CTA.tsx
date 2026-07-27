'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white border border-[#ECECEC] rounded-[36px] p-12 md:p-16 text-center shadow-xl relative overflow-hidden max-w-[960px] mx-auto"
        >
          {/* Decorative gradients */}
          <div className="absolute top-[-150px] right-[-150px] w-[350px] h-[350px] bg-[#FF8B3D]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-150px] left-[-150px] w-[350px] h-[350px] bg-[#FF6200]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            
            {/* Icon */}
            <div className="w-12 h-12 rounded-2xl bg-[#FF6200]/10 flex items-center justify-center text-[#FF6200] mb-8 shadow-sm">
              <Sparkles size={20} />
            </div>

            {/* Heading */}
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight font-bold tracking-tight text-[#111111] mb-6">
              Accelerate your sales proposal pipeline today
            </h2>

            {/* Description */}
            <p className="text-base text-[#666666] leading-relaxed mb-10 max-w-lg">
              Start building tailored, security-first proposals using local-first LLMs and automated document compilers. No card required for 14-day trials.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
              <Link
                href="/signup"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FF6200] text-white text-sm font-semibold rounded-2xl hover:bg-[#FF8B3D] transition-all duration-300 shadow-md shadow-[#FF6200]/10"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 bg-[#FAFAF8] border border-[#ECECEC] text-[#111111] text-sm font-semibold rounded-2xl hover:bg-white hover:border-[#D8D8D8] transition-all duration-300"
              >
                <span>Book Custom Demo</span>
              </Link>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
