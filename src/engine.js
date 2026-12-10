import { GAME_CONFIG, LEVELS } from './levels.js';

export function stepSimulation(levelIndex = 0, ticks = 60) {
  const lvl = LEVELS[Math.max(0, Math.min(levelIndex, LEVELS.length - 1))];
  let score = 0, px = 0, py = 0;
  for (let t = 0; t < ticks; t++) {
    const a = (t * 0.1) % (Math.PI * 2);
    px = Math.cos(a) * (GAME_CONFIG.arenaRadius * 0.4);
    py = Math.sin(a) * (GAME_CONFIG.arenaRadius * 0.4);
    score += Math.round(lvl.orbSpeed * lvl.spawnRate * 10);
  }
  return { level: lvl.name, orbs: lvl.orbs, px: +px.toFixed(2), py: +py.toFixed(2), score };
}
