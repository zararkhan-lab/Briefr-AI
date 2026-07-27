'use client';

import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Briefr AI has entirely redesigned how our enterprise sales representatives prepare for client pitches. Inbound lead files compile into comprehensive briefs and SOC2-compliant proposals in less than two minutes.",
      author: "Jane Doe",
      role: "Lead Cloud Infrastructure Architect",
      company: "Microsoft Redmond",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      quote: "Deploying Briefr locally with our secure Ollama server was incredibly straightforward. Our data never leaves our internal server environments, ensuring complete client list security.",
      author: "Robert Chen",
      role: "Director of Server Infrastructure",
      company: "Tesla Motors",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  return (
    <section className="py-24 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6200] mb-3">Enterprise Testimonials</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Trusted by modern leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col justify-between bg-white border border-[#ECECEC] rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative"
            >
              {/* Giant quote mark */}
              <span className="absolute top-4 right-8 font-serif text-8xl text-[#FF6200]/5 select-none font-bold">“</span>

              <p className="text-base sm:text-lg text-[#111111] font-serif leading-relaxed italic mb-8 relative z-10">
                "{test.quote}"
              </p>

              <div className="flex items-center gap-4 border-t border-[#ECECEC] pt-6 mt-auto">
                <img src={test.avatar} alt={test.author} className="w-12 h-12 rounded-full object-cover border border-[#ECECEC]" />
                <div>
                  <h4 className="text-sm font-bold text-[#111111]">{test.author}</h4>
                  <p className="text-xs text-[#666666]">{test.role} at <span className="font-semibold text-[#111111]">{test.company}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
