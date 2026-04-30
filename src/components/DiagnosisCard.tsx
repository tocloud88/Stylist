import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, UserCircle, Shirt, ArrowRight } from 'lucide-react';
import { MOCK_DIAGNOSIS } from '../data/mockData';

interface DiagnosisCardProps {
  onNext: () => void;
}

const DiagnosisCard: React.FC<DiagnosisCardProps> = ({ onNext }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-16 relative">
        <div className="sticker -top-4 left-1/2 -translate-x-1/2 bg-white text-black">ANALYSIS_COMPLETE</div>
        <h1 className="text-6xl mb-4 italic glow-text">YOUR_DIAGNOSIS</h1>
        <p className="text-text-muted font-black tracking-[0.3em] text-xs">AI BEAUTY ENGINE V.2.0 // EST. 2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        <div className="mz-card p-8 relative group">
          <div className="sticker -top-2 -left-2 bg-accent rotate-[-5deg]">FACE_DATA</div>
          <div className="flex items-start gap-6">
            <div className="p-4 bg-accent/20 text-accent border border-accent">
              <UserCircle size={32} />
            </div>
            <div>
              <h3 className="text-2xl mb-4 text-white italic">FACIAL_ID</h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-[10px] text-text-muted">SKIN_TONE</span>
                  <span className="text-sm font-black text-secondary">{MOCK_DIAGNOSIS.skinTone}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-[10px] text-text-muted">SHAPE</span>
                  <span className="text-sm font-black text-secondary">{MOCK_DIAGNOSIS.faceShape}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mz-card p-8 relative group">
          <div className="sticker -top-2 -right-2 bg-primary rotate-[5deg]">FIT_DATA</div>
          <div className="flex items-start gap-6">
            <div className="p-4 bg-primary/20 text-primary border border-primary">
              <Shirt size={32} />
            </div>
            <div>
              <h3 className="text-2xl mb-4 text-white italic">OUTFIT_ID</h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-[10px] text-text-muted">MOOD</span>
                  <span className="text-sm font-black text-secondary">{MOCK_DIAGNOSIS.outfitMood}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mz-card p-10 mb-16 border-l-8 border-l-secondary bg-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Sparkles size={160} />
        </div>
        <h3 className="text-xs font-black tracking-widest text-secondary mb-6 uppercase">
          // Editor's Terminal
        </h3>
        <p className="text-2xl leading-tight text-white font-bold italic uppercase">
          "{MOCK_DIAGNOSIS.editorComment}"
        </p>
      </div>

      <div className="flex justify-center">
        <button onClick={onNext} className="btn-mz text-xl px-16 py-6 flex items-center gap-4">
          GET_MY_LOOKS <ArrowRight size={24} />
        </button>
      </div>
    </motion.div>
  );
};

export default DiagnosisCard;
