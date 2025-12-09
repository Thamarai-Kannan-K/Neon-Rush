import { useState } from 'react';
import { Play, Trophy, Zap } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export default function GameMenu() {
  const [playerName, setPlayerName] = useState('');
  const { startGame, setPlayerName: setName, highScore } = useGameStore();

  const handleStartGame = () => {
    if (playerName.trim()) {
      setName(playerName);
    }
    startGame();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-lilac-600/40 via-purple-700/40 to-fuchsia-700/40 backdrop-blur-2xl">
      <div className="absolute inset-0 overflow-hidden">

        {/* Soft Lilac blobs */}
        <div className="absolute rounded-full top-1/4 left-1/4 w-96 h-96 bg-lilac-400 mix-blend-overlay filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute rounded-full top-1/3 right-1/4 w-96 h-96 bg-fuchsia-400 mix-blend-overlay filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute rounded-full bottom-1/4 left-1/2 w-96 h-96 bg-violet-500 mix-blend-overlay filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      </div>

      <div className="relative z-10 max-w-2xl px-4 text-center">

  {/* Icon */}
  {/* Icon */}
<div className="mb-8 animate-float">
  <Zap
    className="
      w-28 h-28 mx-auto 
      text-yellow-300 
      drop-shadow-[0_0_35px_rgba(255,255,150,0.9)]
    "
  />
</div>

{/* Title */}
<h1
  className="
    mb-4 
    font-black 
    text-7xl 
    text-lilac-50
    drop-shadow-[0_0_40px_rgba(200,150,255,0.9)]
  "
>
  NEON RUSH
</h1>

  <p className="mb-8 text-xl font-semibold tracking-wide text-lilac-100">
    Survive the cyberpunk chaos. Dodge obstacles. Collect power-ups. Dominate!
  </p>

  {/* Main Card */}
  <div className="p-8 mb-6 border shadow-2xl bg-[#1a0b27]/60 backdrop-blur-2xl rounded-2xl border-lilac-400/40">

    <input
      type="text"
      placeholder="Enter your name"
      value={playerName}
      onChange={(e) => setPlayerName(e.target.value)}
      onKeyPress={(e) => e.key === 'Enter' && handleStartGame()}
      className="w-full px-6 py-4 mb-6 text-lg text-lilac-50 placeholder-lilac-300 bg-[#2a1640]/50 border-2 border-lilac-500/40 rounded-xl focus:outline-none focus:border-pink-400"
      maxLength={15}
    />

    <button
      onClick={handleStartGame}
      className="flex items-center justify-center w-full gap-3 px-8 py-5 text-xl font-bold text-white transition-all duration-300 transform group bg-gradient-to-r from-fuchsia-500 via-lilac-500 to-purple-500 hover:scale-105 rounded-xl"
    >
      <Play className="w-7 h-7 group-hover:animate-pulse" />
      START GAME
    </button>

  </div>

  {/* High Score */}
  {highScore > 0 && (
    <div className="p-4 border bg-lilac-300/20 backdrop-blur-xl rounded-xl border-lilac-200/40 animate-pulse-slow">
      <div className="flex items-center justify-center gap-2 text-lilac-50">
        <Trophy className="w-6 h-6" />
        <span className="text-lg font-bold">High Score: {highScore}</span>
      </div>
    </div>
  )}

  {/* Instructions */}
  <div className="grid grid-cols-3 gap-4 mt-8 text-center">

    <div className="p-4 border rounded-lg bg-[#2a1640]/40 backdrop-blur-xl border-lilac-400/30">
      <div className="text-2xl font-bold text-lilac-200">🎯</div>
      <div className="mt-2 text-sm text-lilac-50">Dodge Obstacles</div>
    </div>

    <div className="p-4 border rounded-lg bg-[#2a1640]/40 backdrop-blur-xl border-pink-300/30">
      <div className="text-2xl font-bold text-pink-300">⚡</div>
      <div className="mt-2 text-sm text-lilac-50">Collect Power-ups</div>
    </div>

    <div className="p-4 border rounded-lg bg-[#2a1640]/40 backdrop-blur-xl border-fuchsia-300/30">
      <div className="text-2xl font-bold text-fuchsia-300">🏆</div>
      <div className="mt-2 text-sm text-lilac-50">Beat High Score</div>
    </div>
  </div>
</div>

        </div>
  );
}
