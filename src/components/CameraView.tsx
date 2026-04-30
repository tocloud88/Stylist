import React, { useState, useEffect } from 'react';
import { Camera, RefreshCw, Maximize, User, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraViewProps {
  onScanComplete: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onScanComplete }) => {
  const [mode, setMode] = useState<'face' | 'body'>('face');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
  };

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsScanning(false);
              onScanComplete();
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isScanning, onScanComplete]);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-2xl mx-auto p-4">
      <div className="relative w-full aspect-[3/4] mz-card overflow-hidden group">
        {/* Mock Camera Feed Background */}
        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
          <User className="w-32 h-32 text-slate-700 opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        </div>

        {/* Stickers */}
        <div className="sticker top-10 -left-2 rotate-[-15deg]">LIVE_FEED</div>
        <div className="sticker bottom-32 -right-4 rotate-[10deg] bg-primary">SCAN_MODE_ACTV</div>

        {/* Scan Line Overlay */}
        {isScanning && <div className="scan-line" />}

        {/* Camera Guidelines */}
        <div className="absolute inset-12 border-[1px] border-secondary/30 pointer-events-none">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-secondary" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-secondary" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-secondary" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-secondary" />
        </div>

        {/* Scanning UI */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-[4px] flex flex-col items-center justify-center z-20"
            >
              <div className="text-3xl font-black text-secondary mb-8 tracking-tighter italic glow-text">
                {mode === 'face' ? 'ANALYZING_FACE' : 'ANALYZING_OUTFIT'}
              </div>
              <div className="w-72 h-4 bg-white/10 border-2 border-white/20 p-1">
                <motion.div 
                  className="h-full bg-secondary shadow-[0_0_15px_var(--secondary)]" 
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                />
              </div>
              <div className="mt-4 text-4xl font-black text-white italic">{scanProgress}%</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls Overlay */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 z-10">
          <button 
            onClick={() => setMode('face')}
            className={`p-5 transition-all border-2 ${mode === 'face' ? 'bg-secondary text-black border-black shadow-[4px_4px_0px_#fff]' : 'bg-black text-white border-white/20 hover:border-white'}`}
          >
            <User size={24} />
          </button>
          <button 
            onClick={startScan}
            disabled={isScanning}
            className="p-8 bg-primary text-black border-4 border-black shadow-[6px_6px_0px_#fff] hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Camera size={40} />
          </button>
          <button 
            onClick={() => setMode('body')}
            className={`p-5 transition-all border-2 ${mode === 'body' ? 'bg-secondary text-black border-black shadow-[4px_4px_0px_#fff]' : 'bg-black text-white border-white/20 hover:border-white'}`}
          >
            <Scan size={24} />
          </button>
        </div>

        <div className="absolute top-8 right-8 text-white/50">
          <Maximize size={24} />
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-4xl mb-3 acid-gradient italic">
          {mode === 'face' ? 'READY TO SCAN' : 'SHOW YOUR FIT'}
        </h2>
        <p className="text-text-muted font-black tracking-widest text-xs uppercase">
          {mode === 'face' ? '[ CLICK THE PINK BUTTON TO START ANALYZING ]' : '[ ENSURE FULL BODY IS VISIBLE IN FRAME ]'}
        </p>
      </div>
    </div>
  );
};

export default CameraView;
