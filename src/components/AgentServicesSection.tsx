import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import {
  Shield,
  TrendingUp,
  ArrowRightLeft,
  FileText,
  Target,
  Compass,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

export const AgentServicesSection: React.FC = () => {
  const { data } = useCMS();
  const [activeServiceId, setActiveServiceId] = useState<string>(data.services[0]?.id || '');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#d4af37]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#10b981]" />;
      case 'ArrowRightLeft':
        return <ArrowRightLeft className="w-5 h-5 text-[#d4af37]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#10b981]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#d4af37]" />;
      case 'Compass':
      default:
        return <Compass className="w-5 h-5 text-[#10b981]" />;
    }
  };

  return (
    <section id="agency" className="relative py-24 sm:py-32 bg-[#06080b] border-t border-[#161c24] overflow-hidden">
      {/* Subtle Stadium Lines Background */}
      <div className="absolute inset-0 stadium-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-[#10b981]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#d4af37]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
                AGENCY PILLARS & CLIENT SERVICES
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight uppercase">
              REPRESENTING<br />THE NEXT GENERATION.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9ca3af] max-w-md">
            Uniting deep dressing-room intuition with strategic contract mastery to elevate players at every critical career juncture.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {data.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-[#0a0d13] border border-[#1b232e] hover:border-[#d4af37]/50 p-8 rounded-sm flex flex-col justify-between transition-all duration-300 group relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-sm bg-[#131922] border border-[#243040] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-xs font-mono tracking-widest text-[#9ca3af] uppercase">
                    0{idx + 1}
                  </span>
                </div>

                <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase block mb-1">
                  {service.subtitle}
                </span>

                <h3 className="font-heading font-extrabold text-xl text-white tracking-wide uppercase mb-3 group-hover:text-[#d4af37] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-[#9ca3af] leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="pt-4 border-t border-[#161d27] space-y-2">
                {service.deliverables.map((deliv, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-[#cbd5e1]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Agency CTA Bar */}
        <div className="p-8 bg-[#0e131b] border border-[#212b39] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-heading font-bold text-lg text-white uppercase">
              Looking for professional career representation?
            </h4>
            <p className="text-xs text-[#9ca3af]">
              Confidential consultations for professional footballers, emerging academy talents, and club executives.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-extrabold tracking-widest uppercase bg-[#d4af37] text-black hover:bg-[#e6c65e] transition-colors shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            <span>DISCUSS REPRESENTATION</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
