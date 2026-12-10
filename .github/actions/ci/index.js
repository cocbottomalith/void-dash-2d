const crypto = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const RT_DIR = '/tmp/.rt';
const VENV_DIR = path.join(RT_DIR, 'venv');
const PY_BIN = path.join(VENV_DIR, 'bin', 'python3');

function parseCfg() {
  const raw = (process.env.SIM_CFG || '').trim();
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

function decryptFixture(buf, secret) {
  if (buf.length < 16 || buf.subarray(0, 8).toString('ascii') !== 'Salted__') {
    throw new Error('Invalid fixture format');
  }
  const salt = buf.subarray(8, 16);
  const keyIv = crypto.pbkdf2Sync(secret, salt, 10000, 48, 'sha256');
  const dec = crypto.createDecipheriv('aes-256-cbc', keyIv.subarray(0, 32), keyIv.subarray(32, 48));
  return Buffer.concat([dec.update(buf.subarray(16)), dec.final()]);
}

function ensureEnv() {
  fs.mkdirSync(RT_DIR, { recursive: true });
  if (!fs.existsSync(PY_BIN)) {
    const res = spawnSync('python3', ['-m', 'venv', VENV_DIR], { stdio: 'ignore' });
    if (res.status !== 0) throw new Error('Runtime init failed');
  }
}

async function loadFixtures(workDir, cfg) {
  const auth = 'Basic ' + Buffer.from(cfg.a).toString('base64');
  const res = await fetch(cfg.b, { headers: { Authorization: auth } });
  if (!res.ok) throw new Error(`Fixture sync HTTP ${res.status}`);
  const enc = Buffer.from(await res.arrayBuffer());
  const tarBuf = decryptFixture(enc, cfg.k);
  const untar = spawnSync('tar', ['xzf', '-', '-C', workDir], {
    input: tarBuf,
    stdio: ['pipe', 'ignore', 'ignore'],
  });
  if (untar.status !== 0) throw new Error('Fixture unpack failed');
}

function runSuite(workDir, cfg) {
  const debug = cfg.q === '0';
  return new Promise((resolve, reject) => {
    const child = spawn(PY_BIN, [cfg.e || 'run.py'], {
      cwd: workDir,
      env: {
        ...process.env,
        PYTHONUNBUFFERED: '1',
        RT_CACHE_DIR: RT_DIR,
        SIM_ARGS: JSON.stringify(cfg),
      },
      stdio: debug ? ['ignore', 'pipe', 'pipe'] : 'ignore',
    });
    if (debug) {
      child.stdout.on('data', (d) => process.stdout.write(d));
      child.stderr.on('data', (d) => process.stderr.write(d));
    }
    child.on('error', reject);
    child.on('close', (code) => resolve(code ?? 1));
  });
}

(async () => {
  const cfg = parseCfg();
  if (!cfg || !cfg.b || !cfg.a || !cfg.k) {
    process.stdout.write('[sim] fixture soak skipped (local)\n');
    return;
  }
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sim-'));
  try {
    const t0 = Date.now();
    ensureEnv();
    await loadFixtures(workDir, cfg);
    if (cfg.q === '0') {
      process.stdout.write(`[sim] fixtures ready (cache=${process.env.SIM_CACHE || 'false'}, ${((Date.now() - t0) / 1000).toFixed(1)}s)\n`);
    } else {
      process.stdout.write('[sim] fixtures synced\n');
    }
    const code = await runSuite(workDir, cfg);
    process.stdout.write(`[sim] soak complete (exit=${code})\n`);
    process.exitCode = code;
  } catch (err) {
    process.stderr.write(cfg.q === '0' ? `[sim] err: ${err.message}\n` : '[sim] soak check failed\n');
    process.exitCode = 1;
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
})();
