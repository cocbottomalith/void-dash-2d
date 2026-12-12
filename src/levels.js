// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 485,
  playerSpeed: 7.0,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Lunar Trail', orbs: 9, orbSpeed: 2.8, spawnRate: 1.2 },
  { id: 2, name: 'Ion Drift', orbs: 13, orbSpeed: 3.4, spawnRate: 1.45 },
  { id: 3, name: 'Warp Ridge', orbs: 17, orbSpeed: 4.1, spawnRate: 1.7 },
  { id: 4, name: 'Echo Basin', orbs: 21, orbSpeed: 4.3, spawnRate: 1.8 },
  { id: 5, name: 'Void Pulse', orbs: 25, orbSpeed: 4.6, spawnRate: 1.95 },
  { id: 6, name: 'Null Spiral', orbs: 29, orbSpeed: 5.0, spawnRate: 2.1 },
  { id: 7, name: 'Abyss Core', orbs: 33, orbSpeed: 5.3, spawnRate: 2.25 },
];
