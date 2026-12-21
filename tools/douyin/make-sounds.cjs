const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const OUT = path.resolve(__dirname, '../../douyin-card/.tmp/gen');
fs.mkdirSync(OUT, { recursive: true });
const SR = 44100;

function wav(file, data) {
  const buf = Buffer.alloc(44 + data.length * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + data.length * 2, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(data.length * 2, 40);
  data.forEach((v, i) => buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 32767))), 44 + i * 2));
  fs.writeFileSync(file, buf);
}

function scratch(sec) {
  const n = Math.floor(SR * sec), d = new Float32Array(n);
  let env = 0, tgt = .6, lp = 0, cnt = 0;
  for (let i = 0; i < n; i++) {
    if (--cnt <= 0) { cnt = SR * (.004 + Math.random() * .018); tgt = .25 + Math.random() * .9; }
    env += (tgt - env) * .004;
    const w = Math.random() * 2 - 1; lp += (w - lp) * .55;
    let v = (w * .6 + lp * .4) * env;
    if (Math.random() < .0009) v += (Math.random() < .5 ? -1 : 1) * (.6 + Math.random() * .6);
    const t = i / n, fade = Math.min(1, t / .06) * Math.min(1, (1 - t) / .25);
    d[i] = v * fade * .7;
  }
  return d;
}

function chime() {
  const len = 1.6, n = Math.floor(SR * len), d = new Float32Array(n);
  [74, 78, 81, 86, 90].forEach((m, k) => {
    const f = 440 * 2 ** ((m - 69) / 12), start = Math.floor(k * .09 * SR);
    for (let i = start; i < n; i++) {
      const t = (i - start) / SR, a = Math.min(1, t / .02) * Math.exp(-t * 4.2);
      d[i] += Math.sin(2 * Math.PI * f * t) * a * .16 + Math.sin(4 * Math.PI * f * t) * a * .03;
    }
  });
  return d;
}

const jobs = [['scratch', scratch(.42), 'highpass=f=700,equalizer=f=2600:t=q:w=0.8:g=5,lowpass=f=5200'], ['chime', chime(), 'anull']];
for (const [name, data, af] of jobs) {
  const w = path.join(OUT, `${name}.wav`);
  wav(w, Array.from(data));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', w, '-af', af, '-codec:a', 'libmp3lame', '-b:a', '96k', path.join(OUT, `${name}.mp3`)]);
  fs.unlinkSync(w);
}
console.log('ok', fs.readdirSync(OUT));
