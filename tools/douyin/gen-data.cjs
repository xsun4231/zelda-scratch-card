const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '../..');
const html = fs.readFileSync(path.join(ROOT, 'card', 'index.html'), 'utf8');
const urls = JSON.parse(fs.readFileSync(path.join(__dirname, 'asset-urls.json'), 'utf8'));

const grab = (name) => {
  const start = html.indexOf(`const ${name}=`);
  const end = html.indexOf('\n];', start);
  return vm.runInNewContext(html.slice(start + name.length + 7, end + 3));
};
const G = grab('G');
const W = grab('W');
const FRM = { oot: 'oot', mm: 'mm', ph: 'ph', eow: 'eow', ww: 'oot', tp: 'oot', ss: 'oot', botw: 'oot', totk: 'oot' };
const PLATE = { oot: '#7a1218', mm: '#3a1760', ph: '#e6c88a', eow: '#f5efe0' };
const LIGHT = { oot: true, mm: true };

const need = (k) => {
  if (!urls[k]) throw new Error(`missing url for ${k}`);
  return urls[k];
};

const frames = Object.fromEntries(Object.keys(PLATE).map(f => [f, { url: need(`frames/${f}.webp`), plate: PLATE[f], lightText: !!LIGHT[f] }]));
const games = W.map(w => {
  const g = G.find(x => x.id === w.id);
  return {
    id: w.id, title: w.t, en: w.en, year: w.y, platform: w.p, sales: w.s, intro: w.i, color: w.c,
    frame: FRM[w.id] || 'eow', sketch: !!(g && g.tmp), cover: need(`img/cover-${w.id}.jpg`),
  };
});
const chars = G.flatMap(g => g.ch.map(([id, name, en, , desc]) => ({ id, name, en, desc, game: g.id, img: need(`img/${id}.webp`) })));
const ids = new Set(chars.map(c => c.id));
if (ids.size !== chars.length) throw new Error('duplicate character id');
for (const g of games) if (!chars.some(c => c.game === g.id)) throw new Error(`no characters for ${g.id}`);

const body = `export interface ZeldaFrame { url: string; plate: string; lightText: boolean }
export interface ZeldaGame { id: string; title: string; en: string; year: number; platform: string; sales: string; intro: string; color: string; frame: string; sketch: boolean; cover: string }
export interface ZeldaChar { id: string; name: string; en: string; desc: string; game: string; img: string }

export const FRAMES: Record<string, ZeldaFrame> = ${JSON.stringify(frames, null, 1)};

export const GAMES: ZeldaGame[] = ${JSON.stringify(games, null, 1)};

export const CHARS: ZeldaChar[] = ${JSON.stringify(chars, null, 1)};

export const SOUNDS = ${JSON.stringify({ scratch: need('gen/scratch.mp3'), chime: need('gen/chime.mp3') })};

export const FOIL_URL = ${JSON.stringify(need('gen/foil.png'))};

export const STORAGE_KEY = "zelda-scratch-v1";
`;
const header = '';
for (const dir of ['opencard/src/data', 'src/data']) {
  const out = path.join(ROOT, 'douyin-card', dir);
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'zelda.ts'), header + body);
}
console.log(`games ${games.length}, chars ${chars.length}, sketch games ${games.filter(g => g.sketch).length}`);
