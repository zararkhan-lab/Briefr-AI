'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';

interface Tier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
  link: string;
}

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const tiers: Tier[] = [
    {
      name: 'Starter',
      price: billingPeriod === 'monthly' ? '$49' : '$39',
      description: 'Ideal for independent consultants or small agencies automating initial workflows.',
      features: [
        '100 lead credits per month',
        'Standard PDF/TXT parsing',
        'Global knowledge vector base (max 5 files)',
        'Ollama local LLM proxy link',
        'Basic document workspace',
        'Email support'
      ],
      cta: 'Start Starter Trial',
      popular: false,
      link: '/signup'
    },
    {
      name: 'Growth',
      price: billingPeriod === 'monthly' ? '$199' : '$159',
      description: 'Perfect for fast-growing sales teams requiring complete KB integrations.',
      features: [
        '1,000 lead credits per month',
        'Full PDF/DOCX/Transcript parsing',
        'Unlimited knowledge category indexing',
        'Priority local Ollama node integrations',
        'Notion-style editor & change tracking',
        'Audit logs & Supabase role policies',
        'Priority Slack & Chat support'
      ],
      cta: 'Start Growth Trial',
      popular: true,
      link: '/signup'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For corporate scale with dedicated security, SLAs, and fine-tuning privileges.',
      features: [
        'Unlimited lead credit credits',
        'Custom local fine-tuning of Llama 3 models',
        'Dedicated secure servers (on-premises setups)',
        'Extended pgvector RAG capabilities',
        'Full RBAC permissions & logs API keys',
        'Dedicated account manager',
        '24/7 Premium SLA phone support'
      ],
      cta: 'Book Enterprise Demo',
      popular: false,
      link: '/signup'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white border-t border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6200] mb-3">Transparent Tiers</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-6">
            Aligned with your scaling needs
          </h2>
          
          {/* Toggle */}
          <div className="inline-flex items-center bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl p-1 mt-2">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                billingPeriod === 'monthly' ? 'bg-[#FF6200] text-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                billingPeriod === 'yearly' ? 'bg-[#FF6200] text-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              <span>Yearly billing</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase ${
                billingPeriod === 'yearly' ? 'bg-white text-[#FF6200]' : 'bg-[#FF6200]/10 text-[#FF6200]'
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-[1080px] mx-auto">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`bg-white border rounded-[32px] p-8 flex flex-col justify-between relative shadow-sm ${
                tier.popular
                  ? 'border-[#FF6200] ring-1 ring-[#FF6200] lg:scale-105 z-10 shadow-md shadow-[#FF6200]/5'
                  : 'border-[#ECECEC]'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-[#FF6200] text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm">
                  Highly Recommended
                </span>
              )}

              <div>
                {/* Name */}
                <h3 className="text-base font-bold text-[#111111] mb-2">{tier.name}</h3>
                
                {/* Description */}
                <p className="text-xs text-[#666666] leading-relaxed mb-6 min-h-[40px]">{tier.description}</p>
                
                {/* Price */}
                <div className="flex items-baseline gap-1.5 mb-8 border-b border-[#ECECEC] pb-6">
                  <span className="text-4xl font-serif font-black tracking-tight text-[#111111]">{tier.price}</span>
                  {tier.price !== 'Custom' && (
                    <span className="text-xs font-semibold text-[#666666]">
                      / month {billingPeriod === 'yearly' ? 'billed annually' : ''}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-xs text-[#111111] leading-normal font-medium">
                      <div className="w-4.5 h-4.5 rounded-full bg-[#FAFAF8] border border-[#ECECEC] flex items-center justify-center text-[#FF6200] shrink-0 mt-0.5">
                        <Check size={11} className="stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href={tier.link}
                className={`w-full py-3.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-center ${
                  tier.popular
                    ? 'bg-[#FF6200] text-white hover:bg-[#FF8B3D] shadow-sm shadow-[#FF6200]/10'
                    : 'bg-white border border-[#ECECEC] text-[#111111] hover:bg-[#FAFAF8] hover:border-[#D8D8D8]'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
