import fs from 'node:fs';
import path from 'node:path';
import { LEVELS } from '../src/levels.js';
import { stepSimulation } from '../src/engine.js';
fs.mkdirSync('dist', { recursive: true });
const summary = LEVELS.map((_, i) => stepSimulation(i, 120));
fs.writeFileSync(path.join('dist', 'manifest.json'), JSON.stringify({ builtAt: new Date().toISOString(), summary }, null, 2));
console.log(`[build] packed ${LEVELS.length} levels -> dist/manifest.json`);
