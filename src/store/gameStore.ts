import { create } from 'zustand';

export type PowerUp = 'shield' | 'speed' | 'double-points' | 'invincibility';

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  type: 'spike' | 'laser' | 'void' | 'meteor';
  speed: number;
}

export interface PowerUpItem {
  id: string;
  x: number;
  y: number;
  type: PowerUp;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  lives: number;
  position: { x: number; y: number };
  activePowerUps: PowerUp[];
}

interface GameState {
  gameStatus: 'menu' | 'playing' | 'paused' | 'gameover';
  player: Player;
  obstacles: Obstacle[];
  powerUps: PowerUpItem[];
  score: number;
  highScore: number;
  level: number;
  gameSpeed: number;
  combo: number;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  updatePlayerPosition: (x: number, y: number) => void;
  addObstacle: (obstacle: Obstacle) => void;
  removeObstacle: (id: string) => void;
  addPowerUp: (powerUp: PowerUpItem) => void;
  removePowerUp: (id: string) => void;
  activatePowerUp: (type: PowerUp) => void;
  increaseScore: (points: number) => void;
  decreaseLife: () => void;
  increaseLevel: () => void;
  resetCombo: () => void;
  increaseCombo: () => void;
  setPlayerName: (name: string) => void;
}

export const useGameStore = create<GameState>((set) => ({
  gameStatus: 'menu',
  player: {
    id: '1',
    name: 'Player',
    score: 0,
    lives: 3,
    position: { x: 50, y: 80 },
    activePowerUps: [],
  },
  obstacles: [],
  powerUps: [],
  score: 0,
  highScore: 0,
  level: 1,
  gameSpeed: 1,
  combo: 0,

  startGame: () =>
    set((state) => ({
      gameStatus: 'playing',
      player: {
        ...state.player,
        lives: 3,
        position: { x: 50, y: 80 },
        activePowerUps: [],
      },
      obstacles: [],
      powerUps: [],
      score: 0,
      level: 1,
      gameSpeed: 1,
      combo: 0,
    })),

  pauseGame: () => set({ gameStatus: 'paused' }),

  resumeGame: () => set({ gameStatus: 'playing' }),

  endGame: () =>
    set((state) => ({
      gameStatus: 'gameover',
      highScore: Math.max(state.score, state.highScore),
    })),

  updatePlayerPosition: (x, y) =>
    set((state) => ({
      player: { ...state.player, position: { x, y } },
    })),

  addObstacle: (obstacle) =>
    set((state) => ({
      obstacles: [...state.obstacles, obstacle],
    })),

  removeObstacle: (id) =>
    set((state) => ({
      obstacles: state.obstacles.filter((obs) => obs.id !== id),
    })),

  addPowerUp: (powerUp) =>
    set((state) => ({
      powerUps: [...state.powerUps, powerUp],
    })),

  removePowerUp: (id) =>
    set((state) => ({
      powerUps: state.powerUps.filter((pu) => pu.id !== id),
    })),

  activatePowerUp: (type) =>
    set((state) => ({
      player: {
        ...state.player,
        activePowerUps: [...state.player.activePowerUps, type],
      },
    })),

  increaseScore: (points) =>
    set((state) => ({
      score: state.score + points * (state.combo > 0 ? state.combo : 1),
    })),

  decreaseLife: () =>
    set((state) => ({
      player: { ...state.player, lives: state.player.lives - 1 },
      combo: 0,
    })),

  increaseLevel: () =>
    set((state) => ({
      level: state.level + 1,
      gameSpeed: Math.min(state.gameSpeed + 0.2, 3),
    })),

  resetCombo: () => set({ combo: 0 }),

  increaseCombo: () =>
    set((state) => ({
      combo: state.combo + 1,
    })),

  setPlayerName: (name) =>
    set((state) => ({
      player: { ...state.player, name },
    })),
}));
