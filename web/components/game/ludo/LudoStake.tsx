import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Coins, Trophy, Sparkles, ChevronRight } from 'lucide-react';

interface LudoStakeProps {
  onNavigate: (screen: string) => void;
}

// Your explicit 23 coin staking tiers
const STAKE_TIERS = [
  100, 200, 300, 400, 500, 600, 700, 800, 900,
  1000, 2000, 3000, 5000, 10000, 20000, 50000,
  100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000
];

export const LudoStake = ({ onNavigate }: LudoStakeProps) => {
  const [selectedStake, setSelectedStake] = useState<number>(1000);
  const [userCoins] = useState<number>(2350); // Current coin wallet balance

  // Calculate potential prize pool (e.g. 4x multiplier for 4 players minus 10% room fee)
  const calculatePrize = (stake: number) => {
    return Math.floor(stake * 4 * 0.9);
  };

  const formatCoins = (val: number) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}K`;
    return val.toLocaleString();
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-950 text-white flex flex-col justify-between p-4 md:p-6 overflow-y-auto">
      
      {/* --- TOP NAV BAR --- */}
      <div className="w-full flex items-center justify-between relative mb-4">
        <button
          onClick={() => onNavigate('play-type')}
          className="w-10 h-10 bg-blue-600/80 hover:bg-blue-500 border border-blue-400/50 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 z-10"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Title Header Badge */}
        <div className="absolute inset-x-0 flex justify-center items-center pointer-events-none">
          <div className="relative px-6 py-1.5 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 border-2 border-yellow-400/80 rounded-full shadow-lg flex items-center gap-1.5">
            <span className="text-yellow-400 text-xs">👑</span>
            <span className="text-sm font-black tracking-wider text-white uppercase">SELECT COIN STAKE</span>
          </div>
        </div>

        {/* User Coins Header Pill */}
        <div className="flex items-center gap-1.5 bg-blue-900/80 border border-yellow-400/50 rounded-full px-3 py-1 text-xs font-bold text-yellow-300 z-10">
          <Coins className="w-3.5 h-3.5" />
          <span>{userCoins.toLocaleString()}</span>
        </div>
      </div>

      {/* --- PRIZE POOL DISPLAY SUMMARY --- */}
      <div className="w-full max-w-md mx-auto bg-gradient-to-r from-amber-500/20 via-yellow-500/30 to-amber-500/20 border-2 border-yellow-400/60 rounded-2xl p-4 text-center backdrop-blur-md shadow-[0_4px_20px_rgba(245,158,11,0.25)] mb-6">
        <p className="text-xs uppercase tracking-widest text-yellow-200 font-semibold flex items-center justify-center gap-1">
          <Trophy className="w-4 h-4 text-yellow-400" />
          <span>ESTIMATED PRIZE POOL</span>
        </p>
        <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-yellow-200 to-yellow-400 mt-1">
          🟡 {calculatePrize(selectedStake).toLocaleString()} COINS
        </div>
        <p className="text-[11px] text-blue-200 mt-1">
          Entry Fee: <span className="font-bold text-yellow-300">{selectedStake.toLocaleString()}</span> Coins
        </p>
      </div>

      {/* --- STAKE TIERS GRID (100 to 10,000,000) --- */}
      <div className="w-full max-w-xl mx-auto my-auto">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[380px] overflow-y-auto pr-1 p-2 bg-blue-950/60 border border-blue-700/50 rounded-2xl backdrop-blur-sm scrollbar-thin scrollbar-thumb-blue-500">
          {STAKE_TIERS.map((tier) => {
            const isSelected = selectedStake === tier;
            const canAfford = userCoins >= tier;

            return (
              <motion.button
                key={tier}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedStake(tier)}
                className={`relative flex flex-col items-center justify-center py-3 px-2 rounded-xl border-2 transition-all ${
                  isSelected
                    ? 'bg-gradient-to-b from-amber-500 to-yellow-600 border-yellow-200 shadow-[0_0_15px_rgba(250,204,21,0.6)] text-slate-950 font-black scale-105 z-10'
                    : canAfford
                    ? 'bg-blue-900/70 hover:bg-blue-800/90 border-blue-400/40 text-white font-bold'
                    : 'bg-blue-950/40 border-blue-900/40 text-blue-400/50 font-medium'
                }`}
              >
                {/* Selection Badge */}
                {isSelected && (
                  <Sparkles className="w-3.5 h-3.5 text-slate-950 absolute top-1 right-1" />
                )}

                <span className="text-xs font-semibold opacity-80 mb-0.5">🟡</span>
                <span className="text-sm font-extrabold tracking-tight">
                  {formatCoins(tier)}
                </span>

                {/* Subtext full amount for clarity on high numbers */}
                <span className="text-[9px] opacity-75 mt-0.5">
                  {tier >= 1000 ? tier.toLocaleString() : ''}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* --- BOTTOM PLAY / START MATCH BUTTON --- */}
      <div className="w-full max-w-xs mx-auto mt-6">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (userCoins < selectedStake) {
              alert('Insufficient coins for this stake level!');
              return;
            }
            onNavigate('board');
          }}
          className={`w-full py-4 border-2 rounded-full font-black tracking-wider flex items-center justify-center gap-2 uppercase text-sm transition-all ${
            userCoins >= selectedStake
              ? 'bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-400 border-green-300 text-white shadow-[0_4px_25px_rgba(16,185,129,0.5)]'
              : 'bg-slate-700 border-slate-500 text-slate-400 cursor-not-allowed opacity-80'
          }`}
        >
          <span>START MATCH ({formatCoins(selectedStake)})</span>
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

    </div>
  );
};