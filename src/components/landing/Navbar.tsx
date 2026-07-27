'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#FAFAF8]/85 backdrop-blur-md border-[#ECECEC] py-4 shadow-sm'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#FF6200] flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105">
            <Cpu size={20} className="stroke-[2.5]" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-[#111111] transition-colors duration-300 group-hover:text-[#FF6200]">
            Briefr
            <span className="text-[#FF6200] font-sans text-xs align-super ml-0.5 tracking-normal font-semibold">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors">
            Features
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors">
            How It Works
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors">
            Pricing
          </Link>
          <a
            href="https://github.com/ollama/ollama"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[#666666] hover:text-[#111111] transition-colors"
          >
            Ollama Integration
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <Link
            href="/login"
            className="text-sm font-medium text-[#111111] hover:text-[#FF6200] transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="group relative inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#FF6200] text-white text-sm font-medium rounded-xl hover:bg-[#FF8B3D] transition-colors duration-300 overflow-hidden shadow-sm shadow-[#FF6200]/10"
          >
            <span>Start Free Trial</span>
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
