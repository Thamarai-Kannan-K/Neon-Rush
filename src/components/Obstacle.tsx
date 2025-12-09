import { useEffect, useState } from 'react';
import { Obstacle as ObstacleType } from '../store/gameStore';

interface ObstacleProps {
  obstacle: ObstacleType;
}

export default function Obstacle({ obstacle }: ObstacleProps) {
  const [position, setPosition] = useState({ x: obstacle.x, y: obstacle.y });

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => ({
        x: prev.x,
        y: prev.y + obstacle.speed,
      }));
    }, 16);

    return () => clearInterval(interval);
  }, [obstacle.speed]);

  const getObstacleStyle = () => {
    switch (obstacle.type) {
      case 'spike':
        return 'bg-gradient-to-br from-red-500 to-orange-500 rotate-45';
      case 'laser':
        return 'bg-gradient-to-r from-pink-500 to-purple-500';
      case 'void':
        return 'bg-gradient-to-br from-purple-900 to-black rounded-full';
      case 'meteor':
        return 'bg-gradient-to-br from-orange-500 to-red-700 rounded-full';
      default:
        return 'bg-red-500';
    }
  };

  const getObstacleIcon = () => {
    switch (obstacle.type) {
      case 'spike':
        return '▲';
      case 'laser':
        return '━';
      case 'void':
        return '●';
      case 'meteor':
        return '☄';
      default:
        return '■';
    }
  };

  const getSize = () => {
    switch (obstacle.type) {
      case 'laser':
        return 'w-32 h-3';
      case 'void':
        return 'w-16 h-16';
      case 'meteor':
        return 'w-14 h-14';
      default:
        return 'w-12 h-12';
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
      <div className={`${getSize()} ${getObstacleStyle()} shadow-2xl border-2 border-white/30 animate-pulse-fast relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"></div>
        <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white opacity-70">
          {getObstacleIcon()}
        </div>
      </div>

      <div className="absolute inset-0 w-full h-full rounded-full bg-red-500/20 blur-xl animate-pulse"></div>

      <style>{`
        @keyframes pulse-fast {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-fast {
          animation: pulse-fast 0.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
