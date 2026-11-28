import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Users, 
  Repeat, 
  Bot, 
  Settings, 
  Trophy, 
  ShoppingCart, 
  Gift, 
  Plus, 
  ChevronRight 
} from 'lucide-react';

interface LudoHomeProps {
  onNavigate: (screen: string) => void;
}

export const LudoHome = ({ onNavigate }: LudoHomeProps) => {
  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-950 text-white flex flex-col justify-between p-4 md:p-6 overflow-y-auto">
      
      {/* --- TOP HEADER BAR --- */}
      <div className="w-full flex items-center justify-between">
        {/* User Profile Badge */}
        <div className="flex items-center gap-3 bg-blue-900/60 border border-blue-500/40 rounded-full p-1.5 pr-4 backdrop-blur-md shadow-lg">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-yellow-400 bg-blue-800 flex items-center justify-center">
            {/* Fallback avatar representation */}
            <span className="font-bold text-sm text-yellow-300">YOU</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-blue-200">YOU</span>
            <div className="flex items-center gap-1.5">
              <span className="text-yellow-400 text-xs">🟡</span>
              <span className="text-sm font-bold tracking-wide">2,350</span>
              <button 
                onClick={() => alert('Add coins / Top-up')}
                className="w-5 h-5 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center text-white text-xs font-bold transition-transform active:scale-95 ml-1 shadow"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Top Right Action Icons */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => alert('Settings')}
            className="w-11 h-11 bg-blue-600/80 hover:bg-blue-500 border border-blue-400/50 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
          >
            <Settings className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={() => alert('Leaderboard / Trophies')}
            className="w-11 h-11 bg-yellow-500 hover:bg-yellow-400 border border-yellow-300 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 text-slate-950"
          >
            <Trophy className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* --- CENTER LOGO & TITLE AREA --- */}
      <div className="flex flex-col items-center my-4">
        {/* Crown & Title */}
        <div className="relative text-center mb-2">
          <div className="text-yellow-400 text-2xl -mb-2">👑</div>
          <h1 className="text-5xl md:text-6xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-yellow-100 to-yellow-400 drop-shadow-[0_4px_10px_rgba(234,179,8,0.5)]">
            LUDO
          </h1>
        </div>
        <p className="text-xs tracking-widest text-blue-300 font-medium uppercase mb-4">
          ★ Play • Roll • Win ★
        </p>
      </div>

      {/* --- GAME MODE BUTTONS (The 4 Main Options) --- */}
      <div className="w-full max-w-md mx-auto flex flex-col gap-3 my-auto">
        
        {/* 1. Online Match (Blue) */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('mode')}
          className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 border-2 border-blue-300/60 rounded-2xl shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-700/60 rounded-xl flex items-center justify-center border border-blue-300/30">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-white tracking-wide">ONLINE MATCH</h3>
              <p className="text-xs text-blue-100">Play with real players</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-blue-200 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* 2. Local Play (Green) */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('mode')}
          className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 border-2 border-green-300/60 rounded-2xl shadow-[0_6px_20px_rgba(16,185,129,0.4)] transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-700/60 rounded-xl flex items-center justify-center border border-green-300/30">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-white tracking-wide">LOCAL PLAY</h3>
              <p className="text-xs text-emerald-100">Pass & Play</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-emerald-200 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* 3. Play & Pass (Yellow/Amber) */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('mode')}
          className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 border-2 border-yellow-200/70 rounded-2xl shadow-[0_6px_20px_rgba(245,158,11,0.4)] transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-600/60 rounded-xl flex items-center justify-center border border-yellow-200/30">
              <Repeat className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-slate-950 tracking-wide">PLAY & PASS</h3>
              <p className="text-xs text-slate-900 font-medium">Take Turns • Enjoy Together</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-slate-900 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* 4. VS Computer (Purple/Indigo) */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('mode')}
          className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border-2 border-purple-300/60 rounded-2xl shadow-[0_6px_20px_rgba(147,51,234,0.4)] transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-700/60 rounded-xl flex items-center justify-center border border-purple-300/30">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-white tracking-wide">VS COMPUTER</h3>
              <p className="text-xs text-purple-100">Play against AI</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-purple-200 group-hover:translate-x-1 transition-transform" />
        </motion.button>

      </div>

      {/* --- BOTTOM UTILITY BUTTONS (Store & Rewards) --- */}
      <div className="w-full max-w-md mx-auto flex justify-between items-center mt-6 pt-2">
        {/* Store Button */}
        <button 
          onClick={() => alert('Store opened')}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-900/80 hover:bg-blue-800 border border-blue-400/40 rounded-xl shadow-md transition-transform active:scale-95"
        >
          <ShoppingCart className="w-5 h-5 text-yellow-400" />
          <span className="text-sm font-bold tracking-wide">Store</span>
        </button>

        {/* Rewards Button */}
        <button 
          onClick={() => alert('Daily Rewards claimed!')}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-900/80 hover:bg-blue-800 border border-blue-400/40 rounded-xl shadow-md transition-transform active:scale-95"
        >
          <Gift className="w-5 h-5 text-yellow-400" />
          <span className="text-sm font-bold tracking-wide">Rewards</span>
        </button>
      </div>

    </div>
  );
};