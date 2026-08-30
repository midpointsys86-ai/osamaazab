import React from 'react';
import { ShieldCheck, Award, TrendingUp, Sparkles, MapPin } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const LiveTicker: React.FC = () => {
  const { data } = useCMS();

  const tickerItems = [
    { text: 'VERIFIED EGYPTIAN PREMIER LEAGUE VETERAN', icon: <ShieldCheck className="w-3.5 h-3.5 text-[#10b981]" /> },
    { text: '340+ OFFICIAL CAREER MATCHES', icon: <Award className="w-3.5 h-3.5 text-[#d4af37]" /> },
    { text: 'FORMER CLUB CAPTAIN · AL MASRY SC', icon: <Sparkles className="w-3.5 h-3.5 text-[#10b981]" /> },
    { text: 'CAF CONFEDERATION CUP SEMI-FINALIST', icon: <Award className="w-3.5 h-3.5 text-[#d4af37]" /> },
    { text: 'CONFIDENTIAL PLAYER REPRESENTATION & TRANSFERS', icon: <TrendingUp className="w-3.5 h-3.5 text-[#10b981]" /> },
    { text: 'HEADQUARTERS: CAIRO · PORT SAID, EGYPT', icon: <MapPin className="w-3.5 h-3.5 text-[#d4af37]" /> },
  ];

  return (
    <div className="bg-[#05070a] border-b border-[#141b25] py-2 overflow-hidden relative z-40 text-[11px] font-mono tracking-widest text-[#9ca3af] uppercase">
      <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_28s_linear_infinite]">
        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 shrink-0">
            {item.icon}
            <span className="text-[#cbd5e1] font-semibold">{item.text}</span>
            <span className="text-[#334155] mx-3">/</span>
          </div>
        ))}
      </div>
    </div>
  );
};
