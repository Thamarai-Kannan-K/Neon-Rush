import { useEffect, useState } from 'react';
import { PowerUpItem } from '../store/gameStore';
import { Shield, Zap, Star, Sparkles } from 'lucide-react';

interface PowerUpProps {
  powerUp: PowerUpItem;
}

export default function PowerUp({ powerUp }: PowerUpProps) {
  const [position, setPosition] = useState({ x: powerUp.x, y: powerUp.y });

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => ({
        x: prev.x,
        y: prev.y + 0.5,
      }));
    }, 16);

    return () => clearInterval(interval);
  }, []);

  const getPowerUpIcon = () => {
    switch (powerUp.type) {
      case 'shield':
        return <Shield className="w-6 h-6" />;
      case 'speed':
        return <Zap className="w-6 h-6" />;
      case 'double-points':
        return <Star className="w-6 h-6" />;
      case 'invincibility':
        return <Sparkles className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const getPowerUpColor = () => {
    switch (powerUp.type) {
      case 'shield':
        return 'from-cyan-400 to-blue-500';
      case 'speed':
        return 'from-yellow-400 to-orange-500';
      case 'double-points':
        return 'from-purple-400 to-pink-500';
      case 'invincibility':
        return 'from-green-400 to-emerald-500';
      default:
        return 'from-yellow-400 to-orange-500';
    }
  };

  return (
    <div
      className="absolute transition-all duration-100 ease-linear"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="relative">
        <div className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getPowerUpColor()} opacity-30 blur-xl animate-ping`}></div>
        </div>

        <div className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${getPowerUpColor()} shadow-2xl border-2 border-white/50 flex items-center justify-center text-white animate-spin-slow`}>
          {getPowerUpIcon()}
        </div>

        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent to-white/40"></div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
