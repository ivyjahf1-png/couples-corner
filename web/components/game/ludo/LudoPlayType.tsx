import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Zap, Coins, Minus, Plus, Search } from 'lucide-react';

interface LudoPlayTypeProps {
  onNavigate: (screen: string) => void;
}

export const LudoPlayType = ({ onNavigate }: LudoPlayTypeProps) => {
  const [gameMode, setGameMode] = useState<'classic' | 'quick'>('classic');
  const [stake, setStake] = useState<number>(100);

  // Available stake steps for minus/plus buttons
  const stakeSteps = [100, 200, 300, 500, 1000, 2000, 5000, 10000];

  const handleDecrease = () => {
    const currentIndex = stakeSteps.indexOf(stake);
    if (currentIndex > 0) {
      setStake(stakeSteps[currentIndex - 1]);
    } else if (stake > 100) {
      setStake(Math.max(100, stake - 100));
    }
  };

  const handleIncrease = () => {
    const currentIndex = stakeSteps.indexOf(stake);
    if (currentIndex !== -1 && currentIndex < stakeSteps.length - 1) {
      setStake(stakeSteps[currentIndex + 1]);
    } else {
      setStake(stake + 100);
    }
  };

  // Prize pool is calculated as 4x the stake (minus room fees)
  const prizePool = stake * 4;

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-indigo-950 via-blue-950 to-slate-950 text-white flex flex-col justify-between p-4 md:p-6 relative overflow-hidden select-none">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* --- TOP HEADER & MODE SWITCHER --- */}
      <div className="w-full flex items-center justify-between relative z-10 mb-6">
        <button
          onClick={() => onNavigate('mode-select')}
          className="w-10 h-10 bg-blue-600/80 hover:bg-blue-500 border border-blue-400/50 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Header Badge */}
        <div className="absolute inset-x-0 flex justify-center pointer-events-none">
          <div className="px-6 py-1.5 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 border-2 border-yellow-400/80 rounded-full shadow-lg flex items-center gap-1.5">
            <span className="text-yellow-400 text-xs">👑</span>
            <span className="text-sm font-black tracking-wider text-white uppercase">PLAY TYPE & MODE</span>
          </div>
        </div>

        <div className="w-10" /> {/* Spacer balance */}
      </div>

      {/* Mode Switcher Tabs (Classic vs Quick) */}
      <div className="w-full max-w-md mx-auto bg-blue-950/80 border-2 border-blue-600/50 rounded-full p-1.5 flex items-center justify-between shadow-lg relative z-10 mb-6">
        <button
          onClick={() => setGameMode('classic')}
          className={`flex-1 py-2.5 rounded-full flex items-center justify-center gap-2 font-black text-xs sm:text-sm tracking-wider uppercase transition-all ${
            gameMode === 'classic'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-[0_0_15px_rgba(250,204,21,0.5)]'
              : 'text-blue-200 hover:text-white'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Classic Mode</span>
        </button>

        <button
          onClick={() => setGameMode('quick')}
          className={`flex-1 py-2.5 rounded-full flex items-center justify-center gap-2 font-black text-xs sm:text-sm tracking-wider uppercase transition-all ${
            gameMode === 'quick'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-[0_0_15px_rgba(250,204,21,0.5)]'
              : 'text-blue-200 hover:text-white'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Quick Mode</span>
        </button>
      </div>

      {/* --- CENTER CONFIGURATION PANEL --- */}
      <div className="w-full max-w-2xl mx-auto my-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-center z-10">
        
        {/* LEFT CARD: MODE DESCRIPTION */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-blue-500/60 rounded-2xl p-5 shadow-xl flex flex-col items-center text-center relative overflow-hidden">
          {/* Background laurel wreath glow */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Trophy & Laurels */}
          <div className="relative mb-3">
            <div className="w-16 h-16 bg-gradient-to-b from-yellow-300 to-amber-500 rounded-2xl border-2 border-yellow-200 shadow-[0_0_20px_rgba(250,204,21,0.5)] flex items-center justify-center text-slate-950">
              <Trophy className="w-9 h-9 fill-slate-950 text-amber-300" />
            </div>
          </div>

          <h2 className="text-xl font-black text-yellow-300 tracking-wider uppercase">
            {gameMode === 'classic' ? 'Classic' : 'Quick'}
          </h2>
          <p className="text-xs text-blue-200 mt-1 max-w-[200px]">
            {gameMode === 'classic' 
              ? 'Play the full Ludo experience with all tokens.' 
              : 'Fast-paced action! Get home with just one token.'}
          </p>
        </div>

        {/* RIGHT CARD: STAKE & PRIZE POOL */}
        <div className="flex flex-col gap-4">
          
          {/* Entry Fee (Stake) Stepper */}
          <div className="bg-blue-900/80 border-2 border-blue-500/60 rounded-2xl p-4 shadow-xl flex flex-col items-center">
            <span className="text-[11px] font-bold tracking-widest text-blue-200 uppercase mb-2">
              ENTRY FEE (STAKE)
            </span>

            <div className="w-full flex items-center justify-between gap-3">
              {/* Minus Button */}
              <button
                onClick={handleDecrease}
                className="w-12 h-12 bg-blue-700 hover:bg-blue-600 border border-blue-400/50 rounded-xl flex items-center justify-center shadow-md active:scale-95 transition-transform"
              >
                <Minus className="w-6 h-6 text-white" />
              </button>

              {/* Stake Amount Display */}
              <div className="flex items-center gap-2 bg-blue-950/90 border border-yellow-400/60 rounded-xl px-5 py-2.5 shadow-inner">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="text-2xl font-black text-yellow-300 tracking-tight">
                  {stake.toLocaleString()}
                </span>
              </div>

              {/* Plus Button */}
              <button
                onClick={handleIncrease}
                className="w-12 h-12 bg-blue-700 hover:bg-blue-600 border border-blue-400/50 rounded-xl flex items-center justify-center shadow-md active:scale-95 transition-transform"
              >
                <Plus className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Prize Pool Display Box */}
          <div className="relative bg-gradient-to-r from-amber-950/80 via-yellow-900/40 to-amber-950/80 border-2 border-yellow-400/80 rounded-2xl p-4 shadow-[0_4px_20px_rgba(245,158,11,0.25)] flex items-center justify-between overflow-hidden">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-yellow-200 uppercase">
                PRIZE POOL
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <Coins className="w-6 h-6 text-yellow-400" />
                <span className="text-2xl font-black text-yellow-300">
                  {prizePool.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Treasure Chest Icon Graphic */}
            <div className="text-3xl filter drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]">
              🧰✨
            </div>
          </div>

        </div>

      </div>

      {/* --- BOTTOM FIND MATCH BUTTON --- */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-full max-w-sm mx-auto mt-4 z-10"
      >
        <button
          onClick={() => onNavigate('player-select')}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-400 border-2 border-green-300 text-white text-base font-black tracking-widest rounded-full uppercase shadow-[0_4px_25px_rgba(16,185,129,0.6)] flex items-center justify-center gap-2 transition-transform active:scale-95"
        >
          <Search className="w-5 h-5" />
          <span>Find Match</span>
        </button>
      </motion.div>

    </div>
  );
};