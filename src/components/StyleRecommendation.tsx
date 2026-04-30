import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { LOOKS } from '../data/mockData';
import type { MakeupLook } from '../data/mockData';

interface StyleRecommendationProps {
  onSelect: (lookId: string) => void;
}

const StyleRecommendation: React.FC<StyleRecommendationProps> = ({ onSelect }) => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-16 relative">
        <div className="sticker -top-4 left-1/2 -translate-x-1/2 bg-accent text-black">SELECT_VIBE</div>
        <h1 className="text-6xl mb-4 italic glow-text">TOP_3_LOOKS</h1>
        <p className="text-text-muted font-black tracking-[0.2em] text-xs">CURATED_JUST_FOR_YOU // HAND_PICKED</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {LOOKS.map((look, index) => (
          <motion.div
            key={look.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="mz-card flex flex-col h-full group cursor-pointer"
            onClick={() => onSelect(look.id)}
          >
            <div className="relative aspect-[4/5] bg-slate-900 overflow-hidden border-b border-white/10">
              <div className="sticker top-4 right-4 bg-white text-black text-[8px]">VIBE_0{index + 1}</div>
              <div className="absolute inset-0 flex items-center justify-center text-white/5 font-black text-8xl rotate-[-10deg] uppercase tracking-tighter italic">
                {look.id}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6">
                <span className="px-4 py-1 bg-secondary text-black text-[10px] font-black uppercase tracking-widest border border-black shadow-[2px_2px_0px_#fff]">
                  {look.mood}
                </span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow bg-black/40">
              <h3 className="text-3xl mb-4 italic text-white group-hover:text-primary transition-colors">{look.title}</h3>
              <p className="text-text-muted text-xs leading-relaxed mb-8 flex-grow uppercase font-medium">{look.description}</p>
              
              <button 
                className="btn-mz w-full flex items-center justify-center gap-3"
              >
                SELECT <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StyleRecommendation;
