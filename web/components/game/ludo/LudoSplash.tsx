import React from 'react';
import { motion } from 'framer-motion';

interface LudoSplashProps {
  onNavigate: (screen: string) => void;
}

export const LudoSplash = ({ onNavigate }: LudoSplashProps) => {
  return (
    <div 
      onClick={() => onNavigate('home')}
      className="w-full h-full min-h-screen bg-gradient-to-b from-blue-950 via-indigo-950 to-slate-950 text-white flex flex-col justify-between items-center p-6 cursor-pointer select-none overflow-hidden relative"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* --- TOP BRANDING & LOGO --- */}
      <div className="flex flex-col items-center pt-10 z-10">
        {/* Crown Icon */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-yellow-400 text-4xl mb-1 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]"
        >
          👑
        </motion.div>

        {/* Game Title Logo */}
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
        >
          Ludo<span className="text-yellow-400">Prime</span>
        </motion.h1>

        {/* Subtitle Line */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-3 mt-2"
        >
          <div className="h-0.5 w-8 bg-blue-400/50" />
          <span className="text-xs font-semibold tracking-widest text-blue-200 uppercase">
            Play • Roll • Win
          </span>
          <div className="h-0.5 w-8 bg-blue-400/50" />
        </motion.div>
      </div>

      {/* --- CENTER 3D GRAPHICS (Floating Dice & Energy Rings) --- */}
      <div className="relative flex items-center justify-center my-auto z-10 w-full max-w-sm h-64">
        {/* Energy Rings / Glowing Orbits */}
        <div className="absolute w-56 h-28 border-2 border-yellow-400/40 rounded-full rotate-[-12deg] shadow-[0_0_20px_rgba(250,204,21,0.3)] animate-pulse" />
        <div className="absolute w-64 h-32 border border-blue-400/30 rounded-full rotate-[15deg]" />

        {/* Floating Dice Centerpiece */}
        <motion.div
          animate={{ 
            y: [-8, 8, -8],
            rotate: [-2, 2, -2]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="w-24 h-24 bg-gradient-to-br from-white via-slate-100 to-slate-300 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] border-2 border-white flex items-center justify-center relative z-20"
        >
          {/* Dice Dots (Face 5 style) */}
          <div className="w-full h-full p-4 grid grid-cols-3 grid-rows-3 items-center justify-items-center">
            <div className="w-3 h-3 bg-slate-900 rounded-full col-start-1 row-start-1" />
            <div className="w-3 h-3 bg-slate-900 rounded-full col-start-3 row-start-1" />
            <div className="w-3.5 h-3.5 bg-red-600 rounded-full col-start-2 row-start-2 shadow-sm" />
            <div className="w-3 h-3 bg-slate-900 rounded-full col-start-1 row-start-3" />
            <div className="w-3 h-3 bg-slate-900 rounded-full col-start-3 row-start-3" />
          </div>
        </motion.div>

        {/* Pawns Podium / Tokens Lineup */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute -bottom-2 flex items-center justify-center gap-4 z-20"
        >
          {/* Green Token */}
          <div className="w-9 h-12 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-full border-2 border-emerald-200 shadow-[0_6px_12px_rgba(16,185,129,0.5)] flex flex-col items-center pt-1">
            <div className="w-4 h-4 bg-emerald-200 rounded-full" />
          </div>

          {/* Yellow Token */}
          <div className="w-9 h-12 bg-gradient-to-t from-amber-500 to-yellow-300 rounded-t-full border-2 border-yellow-100 shadow-[0_6px_12px_rgba(245,158,11,0.5)] flex flex-col items-center pt-1">
            <div className="w-4 h-4 bg-yellow-100 rounded-full" />
          </div>

          {/* Red Token */}
          <div className="w-9 h-12 bg-gradient-to-t from-red-600 to-red-400 rounded-t-full border-2 border-red-200 shadow-[0_6px_12px_rgba(239,68,68,0.5)] flex flex-col items-center pt-1">
            <div className="w-4 h-4 bg-red-200 rounded-full" />
          </div>

          {/* Blue Token */}
          <div className="w-9 h-12 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-full border-2 border-blue-200 shadow-[0_6px_12px_rgba(59,130,246,0.5)] flex flex-col items-center pt-1">
            <div className="w-4 h-4 bg-blue-200 rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* --- BOTTOM CALL TO ACTION --- */}
      <motion.div 
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="pb-8 flex flex-col items-center gap-1 z-10"
      >
        <div className="flex items-center gap-2 text-blue-200">
          <span className="text-lg">👆</span>
          <span className="text-sm font-bold tracking-wider uppercase">
            Tap to Continue
          </span>
        </div>
      </motion.div>

    </div>
  );
};