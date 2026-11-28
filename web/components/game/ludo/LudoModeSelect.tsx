import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit2, ChevronDown } from 'lucide-react';

interface LudoModeSelectProps {
  onNavigate: (screen: string) => void;
}

type PlayerType = 'human' | 'ai';
type ColorOption = 'green' | 'yellow' | 'red' | 'blue';

interface PlayerSlot {
  id: number;
  name: string;
  type: PlayerType;
  color: ColorOption;
  avatar: string;
}

export const LudoModeSelect = ({ onNavigate }: LudoModeSelectProps) => {
  const [playerCount, setPlayerCount] = useState<2 | 4>(2);
  
  const [players, setPlayers] = useState<PlayerSlot[]>([
    { id: 1, name: 'Player 1', type: 'human', color: 'green', avatar: '👦🏽' },
    { id: 2, name: 'Player 2', type: 'human', color: 'yellow', avatar: '👤' },
    { id: 3, name: 'Player 3', type: 'ai', color: 'red', avatar: '🤖' },
    { id: 4, name: 'Player 4', type: 'ai', color: 'blue', avatar: '🤖' },
  ]);

  const updateColor = (playerId: number, color: ColorOption) => {
    setPlayers(prev =>
      prev.map(p => (p.id === playerId ? { ...p, color } : p))
    );
  };

  const updateType = (playerId: number, type: PlayerType) => {
    setPlayers(prev =>
      prev.map(p => (p.id === playerId ? { ...p, type } : p))
    );
  };

  const activePlayers = players.slice(0, playerCount);

  const colorStyles: Record<ColorOption, { bg: string; border: string; highlight: string }> = {
    green: { bg: 'bg-emerald-500', border: 'border-emerald-300', highlight: 'ring-emerald-400' },
    yellow: { bg: 'bg-amber-400', border: 'border-amber-200', highlight: 'ring-amber-300' },
    red: { bg: 'bg-red-500', border: 'border-red-300', highlight: 'ring-red-400' },
    blue: { bg: 'bg-blue-500', border: 'border-blue-300', highlight: 'ring-blue-400' },
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-950 text-white flex flex-col justify-between p-4 md:p-6 overflow-y-auto">
      
      {/* --- TOP NAV BAR --- */}
      <div className="w-full flex items-center justify-between relative mb-4">
        <button
          onClick={() => onNavigate('home')}
          className="w-10 h-10 bg-blue-600/80 hover:bg-blue-500 border border-blue-400/50 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 z-10"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Title Header Badge */}
        <div className="absolute inset-x-0 flex justify-center items-center pointer-events-none">
          <div className="relative px-6 py-1.5 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 border-2 border-yellow-400/80 rounded-full shadow-lg flex items-center gap-1.5">
            <span className="text-yellow-400 text-xs">👑</span>
            <span className="text-sm font-black tracking-wider text-white uppercase">PLAYER SELECTION</span>
          </div>
        </div>

        <div className="w-10" /> {/* Spacer */}
      </div>

      <p className="text-xs text-center text-blue-200 font-medium tracking-wide mb-6">
        Select Players & Assign Colors
      </p>

      {/* --- PLAYER COUNT TOGGLE (2 Players vs 4 Players) --- */}
      <div className="w-full max-w-xs mx-auto bg-blue-950/80 border border-blue-500/40 p-1.5 rounded-full flex gap-1 mb-6 shadow-inner">
        <button
          onClick={() => setPlayerCount(2)}
          className={`flex-1 py-2 rounded-full font-bold text-xs transition-all ${
            playerCount === 2
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md border border-blue-300/40'
              : 'text-blue-300 hover:text-white'
          }`}
        >
          2 Players
        </button>
        <button
          onClick={() => setPlayerCount(4)}
          className={`flex-1 py-2 rounded-full font-bold text-xs transition-all ${
            playerCount === 4
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md border border-blue-300/40'
              : 'text-blue-300 hover:text-white'
          }`}
        >
          4 Players
        </button>
      </div>

      {/* --- PLAYER SELECTION CARDS --- */}
      <div className={`w-full max-w-2xl mx-auto grid gap-4 my-auto ${
        playerCount === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-2'
      }`}>
        {activePlayers.map((player) => (
          <div
            key={player.id}
            className={`bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 ${
              player.color === 'green' ? 'border-emerald-400/70 shadow-[0_0_15px_rgba(16,185,129,0.2)]' :
              player.color === 'yellow' ? 'border-amber-400/70 shadow-[0_0_15px_rgba(245,158,11,0.2)]' :
              player.color === 'red' ? 'border-red-400/70 shadow-[0_0_15px_rgba(239,68,68,0.2)]' :
              'border-blue-400/70 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
            } rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md`}
          >
            {/* Slot Header */}
            <h3 className={`text-center text-sm font-bold tracking-wide mb-3 ${
              player.color === 'yellow' ? 'text-amber-300' : 'text-white'
            }`}>
              {player.name}
            </h3>

            {/* Avatar & Type Selector */}
            <div className="bg-blue-950/60 border border-blue-700/50 rounded-xl p-3 flex items-center justify-between mb-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-blue-800 border-2 border-yellow-400 flex items-center justify-center text-xl shadow-inner">
                  {player.avatar}
                </div>
                <button 
                  onClick={() => alert(`Edit ${player.name} profile`)}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 border border-blue-300 rounded-full flex items-center justify-center text-white"
                >
                  <Edit2 className="w-2.5 h-2.5" />
                </button>
              </div>

              {/* Type Dropdown (Human / AI) */}
              <div className="relative">
                <select
                  value={player.type}
                  onChange={(e) => updateType(player.id, e.target.value as PlayerType)}
                  className="appearance-none bg-blue-900/90 border border-blue-400/40 text-xs font-bold text-white py-1.5 pl-3 pr-7 rounded-lg focus:outline-none cursor-pointer"
                >
                  <option value="human">Human</option>
                  <option value="ai">AI Bot</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-blue-300 absolute right-2 top-2.5 pointer-events-none" />
              </div>
            </div>

            {/* Color Token Chooser */}
            <div className="flex justify-between items-center bg-blue-950/40 p-2 rounded-xl border border-blue-800/60">
              {(['green', 'yellow', 'red', 'blue'] as ColorOption[]).map((c) => (
                <button
                  key={c}
                  onClick={() => updateColor(player.id, c)}
                  className={`w-8 h-8 rounded-full ${colorStyles[c].bg} border-2 ${colorStyles[c].border} transition-all transform flex items-center justify-center shadow-md ${
                    player.color === c ? `scale-110 ring-4 ${colorStyles[c].highlight}` : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="w-3 h-3 rounded-full bg-white/40" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* --- BOTTOM CONTINUE BUTTON --- */}
      <div className="w-full max-w-xs mx-auto mt-6">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('play-type')}
          className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 border-2 border-green-300/80 text-white font-black tracking-wider rounded-full shadow-[0_4px_20px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 uppercase text-sm"
        >
          <span>Continue</span>
          <span className="text-xs">➔</span>
        </motion.button>
      </div>

    </div>
  );
};