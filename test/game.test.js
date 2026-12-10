import assert from 'node:assert/strict';
import { GAME_CONFIG, LEVELS } from '../src/levels.js';
import { stepSimulation } from '../src/engine.js';
assert.ok(GAME_CONFIG.arenaRadius >= 100 && GAME_CONFIG.playerSpeed > 0, 'valid GAME_CONFIG');
assert.ok(Array.isArray(LEVELS) && LEVELS.length >= 1, 'LEVELS non-empty');
for (const lvl of LEVELS) assert.ok(typeof lvl.name === 'string' && lvl.orbs > 0 && lvl.orbSpeed > 0, `valid level ${lvl.id}`);
const res = stepSimulation(0, 100);
assert.ok(res.score > 0, 'positive score');
console.log(`[test] ${LEVELS.length} level presets verified (sample score=${res.score})`);
