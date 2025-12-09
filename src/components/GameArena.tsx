import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { Heart, Zap, Pause, Play } from 'lucide-react';
import Player from './Player';
import Obstacle from './Obstacle';
import PowerUp from './PowerUp';
import { checkCollision, generateObstacle, generatePowerUp } from '../utils/gameUtils';

export default function GameArena() {
  const gameRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 80 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const {
    gameStatus,
    player,
    obstacles,
    powerUps,
    score,
    level,
    combo,
    pauseGame,
    resumeGame,
    endGame,
    updatePlayerPosition,
    addObstacle,
    removeObstacle,
    addPowerUp,
    removePowerUp,
    activatePowerUp,
    increaseScore,
    decreaseLife,
    increaseLevel,
    increaseCombo,
    resetCombo,
    gameSpeed,
  } = useGameStore();

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window);
  }, []);

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const handleMouseMove = (e: MouseEvent) => {
      if (gameRef.current) {
        const rect = gameRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (gameRef.current && e.touches[0]) {
        const rect = gameRef.current.getBoundingClientRect();
        const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
        const y = ((e.touches[0].clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [gameStatus]);

  useEffect(() => {
    updatePlayerPosition(mousePosition.x, mousePosition.y);
  }, [mousePosition, updatePlayerPosition]);

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const obstacleInterval = setInterval(() => {
      addObstacle(generateObstacle(gameSpeed));
    }, Math.max(800 - level * 50, 400));

    const powerUpInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        addPowerUp(generatePowerUp());
      }
    }, 3000);

    const levelUpInterval = setInterval(() => {
      increaseLevel();
    }, 20000);

    return () => {
      clearInterval(obstacleInterval);
      clearInterval(powerUpInterval);
      clearInterval(levelUpInterval);
    };
  }, [gameStatus, level, gameSpeed, addObstacle, addPowerUp, increaseLevel]);

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const gameLoop = setInterval(() => {
      obstacles.forEach((obstacle) => {
        if (obstacle.y > 100) {
          removeObstacle(obstacle.id);
          increaseScore(10);
          increaseCombo();
        } else if (
          checkCollision(player.position, { x: obstacle.x, y: obstacle.y }) &&
          !player.activePowerUps.includes('invincibility') &&
          !player.activePowerUps.includes('shield')
        ) {
          removeObstacle(obstacle.id);
          decreaseLife();
          resetCombo();

          if (player.lives <= 1) {
            endGame();
          }
        }
      });

      powerUps.forEach((powerUp) => {
        if (powerUp.y > 100) {
          removePowerUp(powerUp.id);
        } else if (checkCollision(player.position, { x: powerUp.x, y: powerUp.y })) {
          removePowerUp(powerUp.id);
          activatePowerUp(powerUp.type);
          increaseScore(50);

          setTimeout(() => {
            useGameStore.setState((state) => ({
              player: {
                ...state.player,
                activePowerUps: state.player.activePowerUps.filter((pu) => pu !== powerUp.type),
              },
            }));
          }, 5000);
        }
      });
    }, 16);

    return () => clearInterval(gameLoop);
  }, [
    gameStatus,
    obstacles,
    powerUps,
    player,
    removeObstacle,
    removePowerUp,
    activatePowerUp,
    increaseScore,
    decreaseLife,
    endGame,
    increaseCombo,
    resetCombo,
  ]);

  const handlePauseToggle = () => {
    if (gameStatus === 'playing') {
      pauseGame();
    } else if (gameStatus === 'paused') {
      resumeGame();
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMS4xLS45LTItMi0ycy0yIC45LTIgMiAuOSAyIDIgMiAyLS45IDItMnptMCAyNGMwLTEuMS0uOS0yLTItMnMtMiAuOS0yIDIgLjkgMiAyIDIgMi0uOSAyLTJ6TTE2IDM2YzEuMSAwIDItLjkgMi0ycy0uOS0yLTItMi0yIC45LTIgMiAuOSAyIDIgMnptMjQgMGMxLjEgMCAyLS45IDItMnMtLjktMi0yLTItMiAuOS0yIDIgLjkgMiAyIDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <div className="bg-black/40 backdrop-blur-lg rounded-xl px-6 py-3 border border-pink-500/30">
              <div className="text-pink-400 text-sm font-semibold">SCORE</div>
              <div className="text-white text-3xl font-black">{score}</div>
            </div>
            <div className="bg-black/40 backdrop-blur-lg rounded-xl px-6 py-3 border border-cyan-500/30">
              <div className="text-cyan-400 text-sm font-semibold">LEVEL</div>
              <div className="text-white text-3xl font-black">{level}</div>
            </div>
            {combo > 1 && (
              <div className="bg-black/40 backdrop-blur-lg rounded-xl px-6 py-3 border border-yellow-500/30 animate-pulse">
                <div className="text-yellow-400 text-sm font-semibold">COMBO</div>
                <div className="text-white text-3xl font-black">x{combo}</div>
              </div>
            )}
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex gap-2">
              {Array.from({ length: player.lives }).map((_, i) => (
                <Heart key={i} className="w-8 h-8 text-red-500 fill-red-500 animate-pulse" />
              ))}
            </div>

            {player.activePowerUps.length > 0 && (
              <div className="flex gap-2">
                {player.activePowerUps.map((powerUp, i) => (
                  <div
                    key={i}
                    className="bg-yellow-500/20 backdrop-blur-sm rounded-full p-2 border-2 border-yellow-400 animate-bounce"
                  >
                    <Zap className="w-5 h-5 text-yellow-400" />
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handlePauseToggle}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl p-3 transition-all duration-200 border border-white/30"
            >
              {gameStatus === 'playing' ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div ref={gameRef} className="absolute inset-0 cursor-none">
        <Player position={player.position} activePowerUps={player.activePowerUps} />

        {obstacles.map((obstacle) => (
          <Obstacle key={obstacle.id} obstacle={obstacle} />
        ))}

        {powerUps.map((powerUp) => (
          <PowerUp key={powerUp.id} powerUp={powerUp} />
        ))}

        {isTouchDevice && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 text-sm bg-black/30 px-4 py-2 rounded-full">
            Touch to move
          </div>
        )}
      </div>

      {gameStatus === 'paused' && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-30">
          <div className="bg-gradient-to-br from-purple-900/90 to-pink-900/90 backdrop-blur-xl rounded-3xl p-12 border-4 border-cyan-400/50 shadow-2xl text-center">
            <h2 className="text-6xl font-black text-white mb-6">PAUSED</h2>
            <button
              onClick={resumeGame}
              className="bg-gradient-to-r from-pink-500 to-cyan-500 hover:from-pink-600 hover:to-cyan-600 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 transform hover:scale-105 text-xl flex items-center gap-3 mx-auto"
            >
              <Play className="w-6 h-6" />
              RESUME
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
