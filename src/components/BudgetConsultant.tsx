import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Wallet, RefreshCcw, CheckCircle2, TrendingUp } from 'lucide-react';
import { PRODUCTS, LOOKS } from '../data/mockData';
import type { Product } from '../data/mockData';

interface BudgetConsultantProps {
  selectedLookId: string;
  onRestart: () => void;
}

const BudgetConsultant: React.FC<BudgetConsultantProps> = ({ selectedLookId, onRestart }) => {
  const [budget, setBudget] = useState(100000); // Initial 100k KRW
  
  const selectedLook = useMemo(() => LOOKS.find(l => l.id === selectedLookId), [selectedLookId]);

  const optimizedProducts = useMemo(() => {
    if (!selectedLook) return [];

    // Get all products that match the look's category requirement
    const productsInLook = selectedLook.products.map(pid => PRODUCTS.find(p => p.id === pid)!);
    
    // Total current price
    const currentTotal = productsInLook.reduce((sum, p) => sum + p.price, 0);

    if (currentTotal <= budget) {
      return productsInLook;
    }

    // Budget Optimization Logic
    // If over budget, try to swap Premium items for Value items in the same category
    return productsInLook.map(p => {
      if (p.tier === 'Premium') {
        const alternative = PRODUCTS.find(alt => alt.category === p.category && alt.tier === 'Value');
        if (alternative && (currentTotal - p.price + alternative.price) <= budget + 50000) { // Slack of 50k for logic
          // Actually, let's just greedily swap if we're over budget
          return alternative;
        }
      }
      return p;
    });
  }, [selectedLook, budget]);

  const totalPrice = optimizedProducts.reduce((sum, p) => sum + p.price, 0);
  const isOverBudget = totalPrice > budget;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-12 relative">
        <div className="sticker -top-4 left-1/2 -translate-x-1/2 bg-primary text-black">CHECK_OUT</div>
        <h1 className="text-6xl mb-4 italic glow-text">SHOPPING_BAG</h1>
        <p className="text-text-muted font-black tracking-[0.2em] text-xs">BUDGET_OPTIMIZED // REALTIME_UPDATE</p>
      </div>

      {/* Budget Slider */}
      <div className="mz-card p-10 mb-12 bg-white/5 relative">
        <div className="sticker top-4 right-4 bg-secondary text-black">BUDGET_CTRL</div>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3 text-white">
            <Wallet size={24} className="text-secondary" />
            <span className="font-black tracking-widest text-sm uppercase">MY_BUDGET_LIMIT</span>
          </div>
          <div className="text-4xl font-black text-secondary italic">
            {budget.toLocaleString()}원
          </div>
        </div>
        <input 
          type="range" 
          min="30000" 
          max="200000" 
          step="10000" 
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full h-4 bg-black border-2 border-white/20 appearance-none cursor-pointer accent-secondary"
        />
        <div className="flex justify-between text-[10px] font-black text-text-muted mt-4 tracking-widest">
          <span>30,000 KRW</span>
          <span>100,000 KRW</span>
          <span>200,000 KRW</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-xl font-black italic mb-6 flex items-center gap-3">
            <ShoppingCart size={24} className="text-primary" /> RECOMMENDED_ITEMS
          </h3>
          <AnimatePresence mode="popLayout">
            {optimizedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mz-card p-6 flex items-center justify-between group bg-black/40"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 flex items-center justify-center font-black text-xl border-2 ${product.tier === 'Premium' ? 'bg-primary text-black border-black shadow-[4px_4px_0px_#fff]' : 'bg-secondary text-black border-black shadow-[4px_4px_0px_#fff]'}`}>
                    {product.tier === 'Premium' ? 'P' : 'V'}
                  </div>
                  <div>
                    <h4 className="text-lg font-black italic text-white">{product.name}</h4>
                    <p className="text-[10px] text-text-muted font-black tracking-widest uppercase">{product.brand} // {product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-white italic">{product.price.toLocaleString()}원</div>
                  {product.tier === 'Value' && (
                    <div className="inline-block px-2 py-0.5 bg-accent text-black text-[8px] font-black uppercase mt-1">
                      BEST_VALUE
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="space-y-8">
          <div className="mz-card p-8 border-primary/40 bg-primary/5">
            <h3 className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em] mb-6">SUMMARY_LOG</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-xs font-black">
                <span className="text-text-muted">COUNT</span>
                <span>{optimizedProducts.length} ITEMS</span>
              </div>
              <div className="flex justify-between text-xl font-black italic">
                <span>TOTAL</span>
                <span className={isOverBudget ? 'text-primary' : 'text-secondary underline decoration-4 underline-offset-4'}>
                  {totalPrice.toLocaleString()}원
                </span>
              </div>
            </div>
            
            {isOverBudget ? (
              <div className="p-4 bg-primary text-black font-black text-[10px] uppercase mb-8 shadow-[4px_4px_0px_#fff]">
                BUDGET_EXCEEDED: +{ (totalPrice - budget).toLocaleString() }W
              </div>
            ) : (
              <div className="p-4 bg-secondary text-black font-black text-[10px] uppercase mb-8 shadow-[4px_4px_0px_#fff]">
                BUDGET_OPTIMIZED_STATUS: OK
              </div>
            )}

            <button className="btn-mz w-full py-5 text-sm flex items-center justify-center gap-3">
              CHECKOUT_NOW <CheckCircle2 size={20} />
            </button>
          </div>

          <button 
            onClick={onRestart}
            className="w-full py-4 text-[10px] font-black text-text-muted hover:text-white flex items-center justify-center gap-2 transition-all uppercase tracking-widest"
          >
            <RefreshCcw size={14} /> RESTART_ANALYSIS
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetConsultant;
