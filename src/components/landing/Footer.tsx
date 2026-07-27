'use client';

import Link from 'next/link';
import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#ECECEC] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-[#ECECEC] pb-12 mb-12">
          
          {/* Logo & Pitch */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FF6200] flex items-center justify-center text-white">
                <Cpu size={16} className="stroke-[2.5]" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#111111]">Briefr</span>
            </Link>
            <p className="text-xs text-[#666666] leading-relaxed max-w-xs">
              Next-generation Enterprise Lead Intelligence platform automating sales proposals locally via private LLMs.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">Product</h4>
            <ul className="space-y-3 text-xs font-semibold text-[#666666]">
              <li><Link href="#features" className="hover:text-[#111111] transition-colors">Features</Link></li>
              <li><Link href="#how-it-works" className="hover:text-[#111111] transition-colors">How It Works</Link></li>
              <li><Link href="#pricing" className="hover:text-[#111111] transition-colors">Pricing Plans</Link></li>
              <li><Link href="/login" className="hover:text-[#111111] transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Resources links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">Resources</h4>
            <ul className="space-y-3 text-xs font-semibold text-[#666666]">
              <li><a href="https://github.com/ollama/ollama" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition-colors">Ollama GitHub</a></li>
              <li><a href="https://supabase.com" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition-colors">Supabase Docs</a></li>
              <li><Link href="#" className="hover:text-[#111111] transition-colors">Objection Matrix</Link></li>
              <li><Link href="#" className="hover:text-[#111111] transition-colors">API Docs</Link></li>
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-4">Legal</h4>
            <ul className="space-y-3 text-xs font-semibold text-[#666666]">
              <li><Link href="#" className="hover:text-[#111111] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#111111] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[#111111] transition-colors">Security Auditing</Link></li>
              <li><Link href="#" className="hover:text-[#111111] transition-colors">GDPR / HIPAA</Link></li>
            </ul>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#666666]">
          <span>© {new Date().getFullYear()} Briefr AI. All rights reserved.</span>
          <div className="flex gap-4">
            <span>Powered by Next.js 15 & Tailwind v4</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
