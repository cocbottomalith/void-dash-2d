// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 430,
  playerSpeed: 6.3,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Lunar Trail', orbs: 9, orbSpeed: 2.7, spawnRate: 1.15 },
  { id: 2, name: 'Ion Drift', orbs: 13, orbSpeed: 3.3, spawnRate: 1.4 },
  { id: 3, name: 'Warp Ridge', orbs: 17, orbSpeed: 4.0, spawnRate: 1.65 },
  { id: 4, name: 'Echo Basin', orbs: 21, orbSpeed: 4.2, spawnRate: 1.75 },
  { id: 5, name: 'Void Pulse', orbs: 25, orbSpeed: 4.5, spawnRate: 1.9 },
];
