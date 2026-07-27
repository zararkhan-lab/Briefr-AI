'use client';

import { motion } from 'framer-motion';

export default function TrustedLogos() {
  const logos = [
    { name: 'Stripe', style: 'tracking-tight font-bold' },
    { name: 'Linear', style: 'tracking-wide font-medium' },
    { name: 'Apple', style: 'font-serif tracking-normal font-semibold' },
    { name: 'Vercel', style: 'font-sans font-black uppercase' },
    { name: 'Notion', style: 'font-sans italic font-bold' },
    { name: 'Framer', style: 'tracking-tight font-light uppercase' }
  ];

  return (
    <section className="py-12 border-y border-[#ECECEC] bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#666666] mb-8">
          Designed for Teams Scaling Operations Globally
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 md:gap-x-24">
          {logos.map((logo, idx) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ opacity: 0.9, scale: 1.03 }}
              className={`text-xl md:text-2xl text-[#111111] cursor-default select-none transition-all duration-300 ${logo.style}`}
            >
              {logo.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
