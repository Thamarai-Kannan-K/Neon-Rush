import { PowerUp } from '../store/gameStore';

interface PlayerProps {
  position: { x: number; y: number };
  activePowerUps: PowerUp[];
}

export default function Player({ position, activePowerUps }: PlayerProps) {
  const hasShield = activePowerUps.includes('shield');
  const hasInvincibility = activePowerUps.includes('invincibility');
  const hasSpeed = activePowerUps.includes('speed');

  return (
    <div
      className="absolute transition-all duration-100 ease-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {hasShield && (
        <div className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
          <div className="absolute inset-0 rounded-full bg-cyan-400/30 border-4 border-cyan-400 animate-ping"></div>
          <div className="absolute inset-0 rounded-full bg-cyan-400/20 border-2 border-cyan-400"></div>
        </div>
      )}

      {hasInvincibility && (
        <div className="absolute inset-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 opacity-40 blur-xl animate-spin"></div>
        </div>
      )}

      <div
        className={`relative w-12 h-12 ${hasSpeed ? 'animate-pulse' : ''}`}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 animate-gradient-rotate shadow-2xl"></div>
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-cyan-400"></div>
        <div className="absolute inset-4 rounded-full bg-white shadow-inner"></div>

        <div className="absolute inset-0 flex items-center justify-center text-2xl animate-float">
          ⚡
        </div>
      </div>

      {hasSpeed && (
        <>
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2">
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 100}ms` }}
                ></div>
              ))}
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes gradient-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        .animate-gradient-rotate {
          animation: gradient-rotate 3s linear infinite;
        }
        .animate-float {
          animation: float 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
