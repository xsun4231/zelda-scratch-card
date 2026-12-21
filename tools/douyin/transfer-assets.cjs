const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const PROJ = path.resolve(__dirname, '../../douyin-card');
const MAP = path.join(__dirname, 'asset-urls.json');
const map = fs.existsSync(MAP) ? JSON.parse(fs.readFileSync(MAP, 'utf8')) : {};
const dirs = ['img', 'frames', 'gen'];
const skip = new Set(['gen/hyrule-night-hero-16x9.jpg']);
const files = dirs.flatMap(d => fs.readdirSync(path.join(PROJ, '.tmp', d)).map(f => `${d}/${f}`)).filter(f => !skip.has(f));
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
let done = 0, failed = [];
for (const f of files) {
  if (map[f]) continue;
  try {
    let j;
    for (let attempt = 0; attempt < 4; attempt++) {
      let out;
      try { out = execFileSync('interest-card-cli', ['transfer-file', `.tmp/${f}`, '--json'], { cwd: PROJ, encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'ignore'] }); }
      catch (e) { out = String(e.stdout || ''); }
      j = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
      if (j.ok || j.error?.code !== 'CARD_RATE_LIMITED') break;
      sleep(((j.error.details?.retryAfterSeconds || 3) + 2) * 1000 * (attempt + 1));
    }
    if (!j.ok || !j.data?.url) throw new Error(JSON.stringify(j.error || j).slice(0, 200));
    map[f] = j.data.url;
    fs.writeFileSync(MAP, JSON.stringify(map, null, 1));
    done++;
    sleep(1500);
  } catch (e) { failed.push(`${f}: ${String(e.message).slice(0, 160)}`); }
}
console.log(`transferred ${done}, total ${Object.keys(map).length}/${files.length}, failed ${failed.length}`);
failed.forEach(x => console.log(x));
