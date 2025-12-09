import { Obstacle, PowerUpItem, PowerUp } from '../store/gameStore';

export function generateObstacle(gameSpeed: number): Obstacle {
  const types: Obstacle['type'][] = ['spike', 'laser', 'void', 'meteor'];
  const type = types[Math.floor(Math.random() * types.length)];

  return {
    id: Math.random().toString(36).substr(2, 9),
    x: Math.random() * 90 + 5,
    y: -5,
    type,
    speed: (Math.random() * 0.5 + 0.8) * gameSpeed,
  };
}

export function generatePowerUp(): PowerUpItem {
  const types: PowerUp[] = ['shield', 'speed', 'double-points', 'invincibility'];
  const type = types[Math.floor(Math.random() * types.length)];

  return {
    id: Math.random().toString(36).substr(2, 9),
    x: Math.random() * 80 + 10,
    y: -5,
    type,
  };
}

export function checkCollision(
  pos1: { x: number; y: number },
  pos2: { x: number; y: number },
  threshold: number = 8
): boolean {
  const distance = Math.sqrt(
    Math.pow(pos1.x - pos2.x, 2) + Math.pow(pos1.y - pos2.y, 2)
  );
  return distance < threshold;
}
