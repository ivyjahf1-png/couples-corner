import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Shield, Flame, Trophy, Coins } from 'lucide-react';

interface LudoPlayerSelProps {
  onNavigate: (screen: string) => void;
  stakeAmount?: number;
}

export const LudoPlayerSel = ({ onNavigate, stakeAmount = 11000 }: LudoPlayerSelProps) => {
  const [seconds, setSeconds] = useState(37);

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => (prev > 0 ? prev + 1 : prev));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatBet = (val: number) => {
    if (val >= 1000) return `${val / 1000}K`;
    return val.toString();
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-indigo-950 via-blue-950 to-slate-950 text-white flex flex-col justify-between p-4 md:p-6 relative overflow-hidden select-none">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* --- TOP BAR & SEARCH BANNER --- */}
      <div className="w-full flex flex-col items-center relative z-10">
        
        {/* Navigation & Bet Info Row */}
        <div className="w-full flex items-center justify-between mb-3">
          <button
            onClick={() => onNavigate('stake')}
            className="w-10 h-10 bg-blue-600/80 hover:bg-blue-500 border border-blue-400/50 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          {/* Mode & Bet Pill */}
          <div className="bg-blue-900/90 border border-blue-400/40 rounded-xl px-3 py-1 text-right shadow-md">
            <p className="text-[11px] font-bold text-blue-200">Classic - 4P</p>
            <p className="text-xs font-black text-yellow-300">Bet: {formatBet(stakeAmount)}</p>
          </div>
        </div>

        {/* Searching for Opponent Banner */}
        <motion.div 
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="px-6 py-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 border-2 border-yellow-200 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.5)] text-slate-950 font-black text-sm tracking-wider uppercase mb-3 flex items-center gap-2"
        >
          <span>🔍</span>
          <span>Searching for opponent...</span>
        </motion.div>

        {/* Timer Badge */}
        <div className="flex items-center gap-1.5 bg-blue-900/80 border border-yellow-400/60 rounded-full px-4 py-1 text-xs font-extrabold text-yellow-300 shadow-md">
          <Clock className="w-3.5 h-3.5 text-yellow-400 animate-spin" />
          <span>{formatTime(seconds)}</span>
        </div>
      </div>

      {/* --- MATCHMAKING PLAYER SLOTS --- */}
      <div className="w-full max-w-xl mx-auto my-auto flex flex-col gap-3.5 z-10">
        
        {/* SLOT 1: YOU (Matched) */}
        <div className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 border-2 border-amber-400/80 rounded-2xl p-3 shadow-[0_4px_20px_rgba(245,158,11,0.25)] flex items-center justify-between">
          
          {/* Level Badge Overlay */}
          <div className="absolute -top-3 -left-2 w-7 h-7 bg-gradient-to-b from-purple-500 to-indigo-700 border-2 border-yellow-300 rounded-full flex items-center justify-center text-[11px] font-black shadow-md z-20">
            29
          </div>

          <div className="flex items-center gap-3">
            {/* Avatar with Crown & Border */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-amber-300 text-sm">👑</div>
              <div className="w-14 h-14 rounded-xl bg-blue-800 border-2 border-amber-400 overflow-hidden shadow-inner flex items-center justify-center text-2xl">
                🧔🏽
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tracking-wide text-white">You</span>
                <span className="text-xs">🇳🇬</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-300 mt-0.5">
                <Flame className="w-3 h-3 fill-amber-400" />
                <span>Streak 0</span>
              </div>
            </div>
          </div>

          {/* Right Companion Shield / Pet */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-950/60 border border-amber-500/60 flex items-center justify-center text-xl shadow-inner">
              🐺
            </div>
          </div>
        </div>

        {/* SLOT 2: AYNUR (Matched Opponent) */}
        <div className="relative bg-gradient-to-r from-blue-900/90 via-blue-950 to-blue-900/90 border-2 border-blue-400/70 rounded-2xl p-3 shadow-md flex items-center justify-between">
          
          {/* Level Badge Overlay */}
          <div className="absolute -top-3 -left-2 w-7 h-7 bg-gradient-to-b from-purple-500 to-indigo-700 border-2 border-yellow-300 rounded-full flex items-center justify-center text-[11px] font-black shadow-md z-20">
            16
          </div>

          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-amber-300 text-sm">👑</div>
              <div className="w-14 h-14 rounded-xl bg-blue-800 border-2 border-blue-400 overflow-hidden shadow-inner flex items-center justify-center text-2xl">
                👩🏻‍🦰
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tracking-wide text-white">Aynur</span>
                <span className="text-xs">🇹🇷</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-300 mt-0.5">
                <Flame className="w-3 h-3 fill-amber-400" />
                <span>Streak 3</span>
              </div>
            </div>
          </div>

          {/* Right Companion Shield */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-950/60 border border-blue-500/60 flex items-center justify-center text-xl shadow-inner">
              🐉
            </div>
          </div>
        </div>

        {/* SLOT 3: SEARCHING / QUEUED (Player 3) */}
        <motion.div 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="bg-blue-950/60 border-2 border-dashed border-blue-500/40 rounded-2xl p-3.5 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-900/80 border border-blue-600/50 flex items-center justify-center text-xl animate-pulse">
              ⏳
            </div>
            <div className="flex flex-col gap-1">
              <div className="w-24 h-3 bg-blue-800/60 rounded-full animate-pulse" />
              <div className="w-16 h-2.5 bg-blue-900/60 rounded-full" />
            </div>
          </div>
          <span className="text-xs font-bold text-blue-300/60 tracking-wider uppercase">Finding...</span>
        </motion.div>

        {/* SLOT 4: SEARCHING / QUEUED (Player 4) */}
        <motion.div 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          className="bg-blue-950/60 border-2 border-dashed border-blue-500/40 rounded-2xl p-3.5 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-900/80 border border-blue-600/50 flex items-center justify-center text-xl animate-pulse">
              ⏳
            </div>
            <div className="flex flex-col gap-1">
              <div className="w-28 h-3 bg-blue-800/60 rounded-full animate-pulse" />
              <div className="w-16 h-2.5 bg-blue-900/60 rounded-full" />
            </div>
          </div>
          <span className="text-xs font-bold text-blue-300/60 tracking-wider uppercase">Finding...</span>
        </motion.div>

      </div>

      {/* --- BOTTOM ACTIONS (Cancel / Quick Start Board) --- */}
      <div className="w-full max-w-xs mx-auto mt-4 z-10 flex gap-3">
        <button
          onClick={() => onNavigate('stake')}
          className="flex-1 py-3 bg-red-600/80 hover:bg-red-500 border border-red-400/50 text-white font-bold tracking-wider rounded-full uppercase text-xs shadow-lg transition-transform active:scale-95"
        >
          Cancel
        </button>
        <button
          onClick={() => onNavigate('board')}
          className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 border border-green-300 text-white font-black tracking-wider rounded-full uppercase text-xs shadow-[0_4px_15px_rgba(16,185,129,0.5)] transition-transform active:scale-95"
        >
          Start Match ➔
        </button>
      </div>

    </div>
  );
};