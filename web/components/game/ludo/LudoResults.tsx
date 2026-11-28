import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, Coins, Star, TrendingUp } from 'lucide-react';

interface LudoResultsProps {
  onNavigate: (screen: string) => void;
  stakeAmount?: number;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  isUser: boolean;
  xp: number;
  coins: number;
}

export const LudoResults = ({ onNavigate, stakeAmount = 100 }: LudoResultsProps) => {
  // Dynamically calculate coin rewards based on the entry stake
  const userWinningCoins = stakeAmount * 2;
  const userXp = 500;
  const userRating = 12;

  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, name: 'YOU', avatar: '👦🏽', isUser: true, xp: 500, coins: userWinningCoins },
    { rank: 2, name: 'Player 2', avatar: '👨🏽', isUser: false, xp: 250, coins: Math.floor(stakeAmount * 1.0) },
    { rank: 3, name: 'Player 3', avatar: '🧑🏽', isUser: false, xp: 100, coins: Math.floor(stakeAmount * 0.5) },
    { rank: 4, name: 'Player 4', avatar: '🧔🏽', isUser: false, xp: 50, coins: Math.floor(stakeAmount * 0.25) },
  ];

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-b from-amber-300 to-yellow-500 border-yellow-200 text-slate-950 shadow-[0_0_10px_rgba(245,158,11,0.6)]';
      case 2:
        return 'bg-gradient-to-b from-slate-200 to-slate-400 border-slate-100 text-slate-950';
      case 3:
        return 'bg-gradient-to-b from-amber-600 to-amber-800 border-amber-400 text-amber-100';
      default:
        return 'bg-slate-700/80 border-slate-500 text-slate-300';
    }
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-indigo-950 via-blue-950 to-slate-950 text-white flex flex-col justify-between items-center p-4 md:p-6 relative overflow-hidden select-none">
      
      {/* Background Celebration Rays & Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Sparks & Confetti background layer */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Sparkles className="w-6 h-6 text-yellow-300 absolute top-12 left-10 animate-bounce" />
        <Sparkles className="w-8 h-8 text-amber-400 absolute top-20 right-12 animate-pulse" />
        <Sparkles className="w-5 h-5 text-yellow-200 absolute top-1/2 left-6 animate-pulse" />
        <Sparkles className="w-7 h-7 text-amber-300 absolute bottom-1/3 right-8 animate-bounce" />
      </div>

      {/* --- TOP VICTORY RIBBON & HEADER --- */}
      <div className="w-full max-w-lg flex flex-col items-center pt-6 z-10 relative">
        {/* Crown top anchor */}
        <motion.div 
          initial={{ y: -20, scale: 0.8, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-20 mb-[-14px]"
        >
          <div className="w-14 h-14 bg-gradient-to-b from-yellow-300 to-amber-500 rounded-full border-2 border-yellow-100 flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.8)]">
            <Crown className="w-8 h-8 text-slate-950 fill-amber-300" />
          </div>
        </motion.div>

        {/* Victory Red & Gold Banner */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full relative py-2.5 px-8 bg-gradient-to-r from-red-600 via-red-500 to-red-600 border-y-2 border-yellow-400 shadow-[0_6px_25px_rgba(220,38,38,0.6)] rounded-xl flex flex-col items-center justify-center"
        >
          <h1 className="text-3xl sm:text-4xl font-black tracking-wider text-yellow-300 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            VICTORY!
          </h1>
          <p className="text-xs sm:text-sm font-bold text-white tracking-wide">
            You are the Winner!
          </p>
        </motion.div>
      </div>

      {/* --- CENTER CONTAINER (CHARACTERS & LEADERBOARD) --- */}
      <div className="w-full max-w-xl my-auto z-10 flex flex-col gap-4">
        
        {/* LEADERBOARD CARD */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-blue-950/90 border-2 border-blue-500/50 rounded-2xl p-3 sm:p-4 shadow-[0_8px_30px_rgba(0,0,0,0.7)] backdrop-blur-md flex flex-col gap-2"
        >
          {leaderboardData.map((item) => (
            <div
              key={item.rank}
              className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                item.isUser
                  ? 'bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 border-yellow-400/80 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                  : 'bg-blue-900/40 border-blue-700/40'
              }`}
            >
              {/* Left Rank & Avatar & Name */}
              <div className="flex items-center gap-3">
                {/* Rank Badge */}
                <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-black ${getRankBadge(item.rank)}`}>
                  {item.rank}
                </div>

                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full bg-blue-800 border ${item.isUser ? 'border-yellow-400' : 'border-blue-400/60'} flex items-center justify-center text-lg`}>
                  {item.avatar}
                </div>

                {/* Name */}
                <span className={`text-sm font-extrabold tracking-wide ${item.isUser ? 'text-yellow-300' : 'text-white'}`}>
                  {item.name}
                </span>
              </div>

              {/* Right XP & Coin Earnings */}
              <div className="flex items-center gap-4 text-xs font-black">
                {/* XP */}
                <div className="flex items-center gap-1 text-blue-200">
                  <Crown className="w-3.5 h-3.5 text-blue-400" />
                  <span>+{item.xp} XP</span>
                </div>

                {/* Coins */}
                <div className="flex items-center gap-1 text-yellow-300 min-w-[65px] justify-end">
                  <Coins className="w-3.5 h-3.5" />
                  <span>+{item.coins.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* REWARD STATS SUMMARY BAR */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-blue-950/95 border-2 border-yellow-400/60 rounded-2xl p-3 grid grid-cols-3 gap-2 backdrop-blur-md shadow-lg"
        >
          {/* Stat 1: Coins */}
          <div className="flex flex-col items-center justify-center border-r border-blue-800/80 pr-2">
            <div className="flex items-center gap-1.5 text-yellow-400">
              <Coins className="w-4 h-4" />
              <span className="text-base font-black">+{userWinningCoins.toLocaleString()}</span>
            </div>
            <span className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider mt-0.5">Coins</span>
          </div>

          {/* Stat 2: XP */}
          <div className="flex flex-col items-center justify-center border-r border-blue-800/80 px-2">
            <div className="flex items-center gap-1.5 text-yellow-400">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="text-base font-black">+{userXp}</span>
            </div>
            <span className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider mt-0.5">XP</span>
          </div>

          {/* Stat 3: Rating */}
          <div className="flex flex-col items-center justify-center pl-2">
            <div className="flex items-center gap-1.5 text-purple-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-base font-black">+{userRating}</span>
            </div>
            <span className="text-[10px] font-semibold text-blue-200 uppercase tracking-wider mt-0.5">Rating</span>
          </div>
        </motion.div>

      </div>

      {/* --- BOTTOM CONTINUE BUTTON --- */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="w-full max-w-xs pb-4 z-10"
      >
        <button
          onClick={() => onNavigate('home')}
          className="w-full py-4 bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 hover:from-green-400 hover:to-emerald-400 border-2 border-green-300 text-white text-base font-black tracking-widest rounded-full uppercase shadow-[0_4px_25px_rgba(16,185,129,0.6)] transition-transform active:scale-95"
        >
          Continue
        </button>
      </motion.div>

    </div>
  );
};