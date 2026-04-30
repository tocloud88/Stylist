import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CameraView from './components/CameraView';
import DiagnosisCard from './components/DiagnosisCard';
import StyleRecommendation from './components/StyleRecommendation';
import BudgetConsultant from './components/BudgetConsultant';
import { Sparkles } from 'lucide-react';

type AppStep = 'scan' | 'diagnosis' | 'style' | 'shopping';

function App() {
  const [step, setStep] = useState<AppStep>('scan');
  const [selectedLookId, setSelectedLookId] = useState<string>('');

  const renderStep = () => {
    switch (step) {
      case 'scan':
        return <CameraView onScanComplete={() => setStep('diagnosis')} />;
      case 'diagnosis':
        return <DiagnosisCard onNext={() => setStep('style')} />;
      case 'style':
        return <StyleRecommendation onSelect={(id) => { setSelectedLookId(id); setStep('shopping'); }} />;
      case 'shopping':
        return <BudgetConsultant selectedLookId={selectedLookId} onRestart={() => setStep('scan')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen selection:bg-secondary selection:text-black">
      {/* Header */}
      <header className="p-8 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setStep('scan')}>
          <div className="w-12 h-12 bg-primary flex items-center justify-center text-black shadow-[4px_4px_0px_#fff] group-hover:bg-secondary group-hover:shadow-[4px_4px_0px_var(--primary)] transition-all">
            <Sparkles size={28} />
          </div>
          <h1 className="text-3xl acid-gradient tracking-tighter">
            AI MIRROR <span className="text-white">STYLIST</span>
          </h1>
        </div>
        <nav className="hidden md:flex gap-10 text-[11px] font-black tracking-[0.2em] uppercase">
          <span className={`cursor-pointer transition-colors ${step === 'scan' ? 'text-secondary border-b-2 border-secondary' : 'text-white/40 hover:text-white'}`}>01 // SCAN</span>
          <span className={`cursor-pointer transition-colors ${step === 'diagnosis' ? 'text-secondary border-b-2 border-secondary' : 'text-white/40 hover:text-white'}`}>02 // DIAGNOSIS</span>
          <span className={`cursor-pointer transition-colors ${step === 'style' ? 'text-secondary border-b-2 border-secondary' : 'text-white/40 hover:text-white'}`}>03 // STYLE</span>
          <span className={`cursor-pointer transition-colors ${step === 'shopping' ? 'text-secondary border-b-2 border-secondary' : 'text-white/40 hover:text-white'}`}>04 // SHOPPING</span>
        </nav>
        <div>
          <button className="btn-mz py-2 px-6 text-[10px]">MY_VIBE</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer / Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-black/20 backdrop-blur-md border-t border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] text-white/40 uppercase tracking-[0.2em]">
          <div>© 2024 AI MIRROR STYLIST · PREMIUM BEAUTY TECH</div>
          <div className="flex gap-4">
            <span>System Online</span>
            <span>Vision Engine v2.4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
