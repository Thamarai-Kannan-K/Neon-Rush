import { Trophy, RotateCcw, Home } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export default function GameOver() {
  const { score, highScore, level, player, startGame } = useGameStore();
  const isNewHighScore = score === highScore && score > 0;

  const handleRestart = () => {
    startGame();
  };

  const handleBackToMenu = () => {
    useGameStore.setState({ gameStatus: 'menu' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bg-red-500 rounded-full top-1/4 left-1/4 w-96 h-96 mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bg-purple-500 rounded-full top-1/3 right-1/4 w-96 h-96 mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-2xl px-4 text-center">
        {isNewHighScore && (
          <div className="mb-6 animate-bounce">
            <Trophy className="w-20 h-20 mx-auto text-yellow-400 drop-shadow-2xl" />
            <p className="mt-2 text-2xl font-bold text-yellow-400 animate-pulse">NEW HIGH SCORE!</p>
          </div>
        )}

        <h1 className="mb-6 font-black text-transparent text-7xl bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text">
          GAME OVER
        </h1>

        <p className="mb-8 text-2xl text-gray-300">
          Good run, <span className="font-bold text-cyan-400">{player.name}</span>!
        </p>

        <div className="p-8 mb-8 border-2 shadow-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-xl rounded-2xl border-pink-500/30">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="p-6 border bg-black/30 rounded-xl border-cyan-500/30">
              <div className="mb-2 text-sm font-semibold text-cyan-400">FINAL SCORE</div>
              <div className="text-5xl font-black text-white">{score}</div>
            </div>
            <div className="p-6 border bg-black/30 rounded-xl border-pink-500/30">
              <div className="mb-2 text-sm font-semibold text-pink-400">LEVEL REACHED</div>
              <div className="text-5xl font-black text-white">{level}</div>
            </div>
          </div>

          <div className="p-4 border bg-yellow-500/20 rounded-xl border-yellow-400/40">
            <div className="flex items-center justify-center gap-2 text-yellow-300">
              <Trophy className="w-6 h-6" />
              <span className="text-lg font-bold">High Score: {highScore}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleRestart}
            className="flex items-center gap-3 px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform group bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 rounded-xl hover:scale-105 hover:shadow-2xl"
          >
            <RotateCcw className="w-6 h-6 transition-transform duration-500 group-hover:rotate-180" />
            PLAY AGAIN
          </button>

          <button
            onClick={handleBackToMenu}
            className="flex items-center gap-3 px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform border bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl hover:scale-105 border-white/30"
          >
            <Home className="w-6 h-6" />
            MAIN MENU
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
