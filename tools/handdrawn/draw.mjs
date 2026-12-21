// 手绘风 Q 版角色生成器：输出 SVG（viewBox 300x400），铅笔描线 + 水彩质感滤镜
const INK = '#2e2a4a';
const S = `stroke="${INK}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"`;
const SKIN = '#f6d2b0', SKIN_D = '#e9b892';

const defs = seed => `<defs>
<filter id="hd" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="${seed}" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="17" xChannelSelector="R" yChannelSelector="G" result="d0"/>
 <feColorMatrix in="d0" type="saturate" values="1.45" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.035 0.42" numOctaves="2" seed="${seed + 3}" result="st"/>
 <feColorMatrix in="st" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4.2 0 0 0 -1.35" result="mask"/>
 <feComposite in="d" in2="mask" operator="in" result="wax"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.5 0.08" numOctaves="1" seed="${seed + 9}" result="g"/>
 <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.2 -0.62" result="gc"/>
 <feComposite in="gc" in2="wax" operator="in" result="gi"/>
 <feMerge><feMergeNode in="wax"/><feMergeNode in="gi"/></feMerge>
</filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>`;

const wrap = (body, seed = 3) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="600" height="800">${defs(seed)}<g filter="url(#hd)"><g transform="translate(150 210) scale(.9) rotate(${(seed * 37 % 9) - 4}) translate(-150 -210)">${body}</g></g></svg>`;

// ---------- 部件 ----------
const ears = (skin) => `<path d="M92 132 L58 112 L96 150 Z" fill="${skin}" ${S}/><path d="M208 132 L242 112 L204 150 Z" fill="${skin}" ${S}/>`;
const face = (o = {}) => {
  const e = o.eyes || 'normal', y = 148;
  let eyes;
  if (e === 'closed') eyes = `<path d="M120 ${y} q10 7 20 0 M160 ${y} q10 7 20 0" fill="none" ${S}/>`;
  else if (e === 'glow') eyes = `<ellipse cx="130" cy="${y}" rx="8" ry="6" fill="${o.eyeColor || '#e0402a'}" ${S}/><ellipse cx="170" cy="${y}" rx="8" ry="6" fill="${o.eyeColor || '#e0402a'}" ${S}/>`;
  else if (e === 'stern') eyes = `<path d="M118 ${y - 8} l22 5 M182 ${y - 8} l-22 5" fill="none" ${S}/><ellipse cx="130" cy="${y + 3}" rx="5" ry="6" fill="${INK}"/><ellipse cx="170" cy="${y + 3}" rx="5" ry="6" fill="${INK}"/>`;
  else eyes = `<ellipse cx="130" cy="${y}" rx="7" ry="10" fill="${INK}"/><ellipse cx="170" cy="${y}" rx="7" ry="10" fill="${INK}"/><circle cx="132" cy="${y - 4}" r="2.6" fill="#fff"/><circle cx="172" cy="${y - 4}" r="2.6" fill="#fff"/>` + (o.iris ? `<ellipse cx="130" cy="${y + 3}" rx="5" ry="5" fill="${o.iris}" opacity=".7"/><ellipse cx="170" cy="${y + 3}" rx="5" ry="5" fill="${o.iris}" opacity=".7"/>` : '');
  const mouth = o.mouth === 'grin' ? `<path d="M138 172 q12 12 24 0 Z" fill="#fff" ${S}/>` : o.mouth === 'smirk' ? `<path d="M140 172 q12 6 22 -4" fill="none" ${S}/>` : o.mouth === 'tongue' ? `<path d="M140 170 q10 8 20 0" fill="none" ${S}/><path d="M150 175 q4 12 9 0" fill="#d9606a" ${S}/>` : `<path d="M142 172 q8 6 16 0" fill="none" ${S}/>`;
  const blush = o.noBlush ? '' : `<ellipse cx="116" cy="166" rx="9" ry="5" fill="#f08a8a" opacity=".45"/><ellipse cx="184" cy="166" rx="9" ry="5" fill="#f08a8a" opacity=".45"/>`;
  return eyes + blush + mouth + (o.marks ? `<path d="M118 160 l-6 14 M182 160 l6 14" stroke="${o.marks}" stroke-width="4" stroke-linecap="round"/>` : '');
};
const head = (skin) => `<circle cx="150" cy="140" r="58" fill="${skin}" ${S}/>`;

const hairBack = (st, c) => ({
  long: `<path d="M92 120 Q84 230 100 262 L200 262 Q216 230 208 120 Z" fill="${c}" ${S}/>`,
  longwhite: `<path d="M92 120 Q80 220 96 250 L204 250 Q220 220 208 120 Z" fill="${c}" ${S}/>`,
  big: `<path d="M70 140 Q60 60 150 52 Q240 60 230 140 Q246 210 200 236 L100 236 Q54 210 70 140 Z" fill="${c}" ${S}/>`,
  braid: `<path d="M196 150 Q222 190 206 236" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/><path d="M196 150 Q222 190 206 236" fill="none" ${S} stroke-dasharray="2 10"/>`,
  pony: `<path d="M190 100 Q240 120 226 196 Q212 170 196 140 Z" fill="${c}" ${S}/>`,
}[st] || '');
const hairFront = (st, c) => ({
  bangs: `<path d="M92 128 Q96 76 150 74 Q204 76 208 128 Q190 104 172 112 Q160 96 146 110 Q128 98 112 116 Q100 112 92 128 Z" fill="${c}" ${S}/>`,
  long: `<path d="M92 132 Q94 76 150 74 Q206 76 208 132 Q186 98 150 104 Q114 98 92 132 Z" fill="${c}" ${S}/><path d="M150 76 L150 104" fill="none" ${S}/>`,
  longwhite: `<path d="M92 134 Q90 74 156 72 Q214 80 210 134 Q196 92 168 98 Q140 118 112 104 Q100 116 92 134 Z" fill="${c}" ${S}/>`,
  short: `<path d="M92 130 Q92 74 150 74 Q208 74 208 130 Q190 100 150 102 Q110 100 92 130 Z" fill="${c}" ${S}/>`,
  spiky: `<path d="M90 130 L84 92 L106 100 L104 70 L128 88 L140 60 L156 86 L176 62 L184 92 L208 80 L204 110 L214 130 Q186 104 150 106 Q112 104 90 130 Z" fill="${c}" ${S}/>`,
  bob: `<path d="M88 160 Q84 76 150 74 Q216 76 212 160 Q200 150 200 120 Q170 104 150 112 Q124 104 100 120 Q100 150 88 160 Z" fill="${c}" ${S}/>`,
  pink: `<path d="M92 130 Q94 74 150 74 Q206 74 208 130 Q194 104 176 110 Q164 94 150 108 Q132 94 118 112 Q104 108 92 130 Z" fill="${c}" ${S}/>`,
  wild: `<path d="M86 140 Q70 70 150 62 Q232 70 214 140 Q206 106 186 100 L190 120 L170 102 L160 122 L148 100 L132 120 L126 100 L110 118 L110 100 Q92 110 86 140 Z" fill="${c}" ${S}/>`,
  none: '',
}[st] || '');

const hat = (h, c) => ({
  cap: `<path d="M94 116 Q100 58 160 60 Q206 66 214 112 Q236 150 268 214 Q244 200 222 182 Q214 150 206 128 Q160 100 94 116 Z" fill="${c}" ${S}/>`,
  tiara: `<path d="M118 84 L126 66 L138 80 L150 58 L162 80 L174 66 L182 84 Q150 76 118 84 Z" fill="#f2c94c" ${S}/><circle cx="150" cy="74" r="4" fill="#d9465a" ${S}/>`,
  rabbit: `<path d="M86 150 Q80 70 150 64 Q220 70 214 150 Q200 104 150 100 Q100 104 86 150 Z" fill="${c}" ${S}/><path d="M112 76 Q96 10 120 8 Q136 20 132 70 Z" fill="${c}" ${S}/><path d="M168 70 Q170 14 192 12 Q210 30 186 78 Z" fill="${c}" ${S}/><path d="M116 66 Q108 30 120 22 M180 66 Q186 34 192 26" fill="none" stroke="#e6b4c8" stroke-width="6"/>`,
  tophat: `<path d="M104 96 L196 96 L196 104 L104 104 Z" fill="${c}" ${S}/><path d="M118 96 L122 30 L178 30 L182 96 Z" fill="${c}" ${S}/><path d="M120 82 L180 82" stroke="#b33" stroke-width="7"/>`,
  engineer: `<path d="M90 120 Q94 66 150 66 Q206 66 210 120 Q150 102 90 120 Z" fill="${c}" ${S}/><path d="M90 120 Q150 104 210 120 Q236 128 236 136 Q160 120 90 120 Z" fill="#2a3550" ${S}/><circle cx="150" cy="88" r="7" fill="#f2c94c" ${S}/>`,
  pointed: `<path d="M86 126 Q150 96 214 126 Q190 90 160 20 Q150 6 142 22 Q110 90 86 126 Z" fill="${c}" ${S}/><ellipse cx="150" cy="96" rx="14" ry="10" fill="#fff" ${S}/><circle cx="150" cy="96" r="6" fill="#c0303a"/>`,
  helm: `<path d="M86 160 Q74 60 150 52 Q226 60 214 160 L196 170 L190 120 L110 120 L104 170 Z" fill="${c}" ${S}/><path d="M104 120 L196 120" fill="none" ${S}/>`,
  zant: `<path d="M84 180 Q70 84 150 58 Q230 84 216 180 Q150 200 84 180 Z" fill="#3a4a3a" ${S}/><path d="M104 150 Q150 120 196 150 Q150 166 104 150 Z" fill="#c8b06a" ${S}/><path d="M150 58 L150 34 Q170 40 166 60" fill="#3a4a3a" ${S}/><circle cx="126" cy="146" r="5" fill="#ffe27a"/><circle cx="174" cy="146" r="5" fill="#ffe27a"/>`,
  shroud: `<path d="M84 150 Q76 64 150 58 Q224 64 216 150 Q204 120 150 116 Q96 120 84 150 Z" fill="${c}" ${S}/>`,
}[h] || '');

const legs = (tights, boots) => `<path d="M126 300 L124 350 M174 300 L176 350" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="M126 300 L124 350 M174 300 L176 350" fill="none" stroke="${tights}" stroke-width="21" stroke-linecap="round"/><path d="M106 344 Q106 368 120 372 L146 372 Q150 352 140 340 Z M194 344 Q194 368 180 372 L154 372 Q150 352 160 340 Z" fill="${boots}" ${S}/>`;
const tunic = (c, trim, belt = '#7a4a24') => `<path d="M112 196 Q150 184 188 196 L206 304 Q150 318 94 304 Z" fill="${c}" ${S}/><path d="M104 246 L196 246" fill="none" stroke="${belt}" stroke-width="12"/><path d="M104 246 L196 246" fill="none" ${S} stroke-width="2"/><rect x="140" y="238" width="20" height="16" rx="3" fill="#e8c35a" ${S}/>` + (trim ? `<path d="M128 194 L150 222 L172 194" fill="none" stroke="${trim}" stroke-width="7"/>` : '');
const gown = (c, trim) => `<path d="M114 194 Q150 182 186 194 L226 368 Q150 386 74 368 Z" fill="${c}" ${S}/>` + (trim ? `<path d="M100 300 Q150 316 200 300 M90 340 Q150 358 210 340" fill="none" stroke="${trim}" stroke-width="6"/><path d="M134 196 L150 260 L166 196" fill="${trim}" ${S}/>` : '');
const robe = (c, trim) => `<path d="M110 194 Q150 182 190 194 L214 370 Q150 380 86 370 Z" fill="${c}" ${S}/>` + (trim ? `<path d="M150 194 L150 372" fill="none" stroke="${trim}" stroke-width="8"/>` : '');
const cape = c => `<path d="M112 196 Q70 260 70 350 Q150 368 230 350 Q230 260 188 196 Z" fill="${c}" ${S}/>`;
const arms = (sleeve, skin, pose = 'down') => {
  const R = pose === 'raise' ? 'M188 206 Q216 190 226 160' : pose === 'out' ? 'M188 206 Q220 220 236 236' : 'M188 206 Q206 236 210 266';
  const L = pose === 'pray' ? 'M112 206 Q118 236 142 252' : 'M112 206 Q94 236 90 266';
  const Rp = pose === 'pray' ? 'M188 206 Q182 236 158 252' : R;
  const hand = d => { const m = d.match(/(\d+) (\d+)$/); return `<circle cx="${m[1]}" cy="${m[2]}" r="11" fill="${skin}" ${S}/>`; };
  return `<path d="${L}" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="${L}" fill="none" stroke="${sleeve}" stroke-width="19" stroke-linecap="round"/><path d="${Rp}" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="${Rp}" fill="none" stroke="${sleeve}" stroke-width="19" stroke-linecap="round"/>` + hand(L) + hand(Rp);
};
const handPos = pose => pose === 'raise' ? [226, 160] : pose === 'out' ? [236, 236] : [210, 266];
const item = (it, pose) => {
  const [x, y] = handPos(pose);
  const L = [90, 266];
  switch (it) {
    case 'sword': return `<g transform="rotate(${pose === 'raise' ? -10 : 18} ${x} ${y})"><path d="M${x - 6} ${y - 14} L${x - 6} ${y - 118} L${x} ${y - 132} L${x + 6} ${y - 118} L${x + 6} ${y - 14} Z" fill="#dfe6ee" ${S}/><path d="M${x - 20} ${y - 12} L${x + 20} ${y - 12}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x - 20} ${y - 12} L${x + 20} ${y - 12}" stroke="#5a6fb0" stroke-width="6" stroke-linecap="round"/><path d="M${x} ${y - 8} L${x} ${y + 14}" stroke="#5a3a8a" stroke-width="8" stroke-linecap="round"/></g>`;
    case 'woodsword': return `<g transform="rotate(18 ${x} ${y})"><path d="M${x - 6} ${y - 14} L${x - 6} ${y - 90} L${x} ${y - 100} L${x + 6} ${y - 90} L${x + 6} ${y - 14} Z" fill="#c99a5b" ${S}/><path d="M${x - 16} ${y - 12} L${x + 16} ${y - 12}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x - 16} ${y - 12} L${x + 16} ${y - 12}" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/></g>`;
    case 'trident': return `<path d="M${x} ${y + 90} L${x} ${y - 140}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y + 90} L${x} ${y - 140}" stroke="#9aa3ad" stroke-width="5" stroke-linecap="round"/><path d="M${x - 22} ${y - 160} L${x - 22} ${y - 130} Q${x} ${y - 116} ${x + 22} ${y - 130} L${x + 22} ${y - 160} M${x} ${y - 172} L${x} ${y - 130}" fill="none" stroke="#9aa3ad" stroke-width="6"/><path d="M${x - 22} ${y - 160} L${x - 22} ${y - 130} Q${x} ${y - 116} ${x + 22} ${y - 130} L${x + 22} ${y - 160} M${x} ${y - 172} L${x} ${y - 130}" fill="none" ${S} stroke-width="2"/>`;
    case 'staff': return `<path d="M${x} ${y + 96} L${x} ${y - 120}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x} ${y + 96} L${x} ${y - 120}" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="${y - 128}" r="14" fill="#7fd0e8" ${S}/>`;
    case 'rod': return `<path d="M${x} ${y + 30} L${x + 10} ${y - 70}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y + 30} L${x + 10} ${y - 70}" stroke="#c8a24a" stroke-width="5" stroke-linecap="round"/><path d="M${x + 10} ${y - 92} l10 14 l-10 14 l-10 -14 Z" fill="#e85a8a" ${S}/>`;
    case 'baton': return `<path d="M${x} ${y} L${x + 30} ${y - 60}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x} ${y} L${x + 30} ${y - 60}" stroke="#f4f0e0" stroke-width="4" stroke-linecap="round"/><path d="M${x + 36} ${y - 74} q10 -6 16 4 M${x + 40} ${y - 86} q14 -8 22 6" fill="none" stroke="#7fb8d8" stroke-width="3"/>`;
    case 'harp': return `<path d="M${L[0] + 30} ${L[1] - 70} Q${L[0] + 74} ${L[1] - 64} ${L[0] + 70} ${L[1] - 4} Q${L[0] + 30} ${L[1] + 10} ${L[0] + 30} ${L[1] - 70} Z" fill="none" stroke="#e8c35a" stroke-width="7"/><path d="M${L[0] + 40} ${L[1] - 60} L${L[0] + 40} ${L[1]} M${L[0] + 52} ${L[1] - 60} L${L[0] + 52} ${L[1] - 2} M${L[0] + 62} ${L[1] - 52} L${L[0] + 62} ${L[1] - 4}" stroke="#fff" stroke-width="1.5"/>`;
    case 'flute': return `<path d="M${x - 50} ${y - 30} L${x} ${y}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x - 50} ${y - 30} L${x} ${y}" stroke="#d8c08a" stroke-width="6" stroke-linecap="round"/>`;
    case 'slate': return `<rect x="${x - 4}" y="${y - 26}" width="34" height="46" rx="6" fill="#3a3a44" ${S}/><circle cx="${x + 13}" cy="${y - 3}" r="7" fill="#f2a84a" opacity=".9"/>`;
    case 'flower': return `<circle cx="${x}" cy="${y - 14}" r="9" fill="#e8607a" ${S}/><path d="M${x} ${y - 6} L${x} ${y + 30}" stroke="#4a8a4a" stroke-width="4"/>`;
    case 'brush': return `<path d="M${x} ${y + 70} L${x} ${y - 110}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x} ${y + 70} L${x} ${y - 110}" stroke="#7a3a8a" stroke-width="6" stroke-linecap="round"/><path d="M${x - 14} ${y - 110} Q${x} ${y - 150} ${x + 14} ${y - 110} Z" fill="#f2c94c" ${S}/>`;
    case 'triforce-arm': return '';
    default: return '';
  }
};
const shield = (c = '#3a5aa8', emblem = '#e8c35a') => `<path d="M64 232 L118 232 L116 290 Q91 318 66 290 Z" fill="${c}" ${S}/><path d="M91 246 l10 18 h-20 Z" fill="${emblem}" ${S} stroke-width="2"/>`;
const woodshield = () => `<path d="M64 234 L118 234 L116 292 Q91 312 66 292 Z" fill="#b8844a" ${S}/><path d="M74 248 L108 248 M72 264 L110 264 M74 280 L108 280" stroke="#8a5a2a" stroke-width="3"/>`;

function human(o) {
  const skin = o.skin || SKIN, pose = o.pose || 'down';
  let s = '';
  if (o.cape) s += cape(o.cape);
  s += hairBack(o.hairBack || '', o.hair);
  if (o.hatBack) s += o.hatBack;
  if (o.dress === 'gown') s += gown(o.outfit, o.trim);
  else if (o.dress === 'robe') { s += legs(o.tights || '#eee', o.boots || '#6a4a2a'); s += robe(o.outfit, o.trim); }
  else { s += legs(o.tights || '#f2eee0', o.boots || '#7a4a24'); s += tunic(o.outfit, o.trim, o.belt); }
  if (o.under) s += o.under;
  s += arms(o.sleeve || o.outfit, skin, pose);
  if (o.shield) s += o.shield;
  s += item(o.item, pose);
  if (o.ears !== false) s += ears(skin);
  s += head(skin);
  if (o.beard) s += `<path d="M104 150 Q110 238 150 250 Q190 238 196 150 Q176 186 150 176 Q124 186 104 150 Z" fill="${o.beard}" ${S}/><path d="M130 168 q20 -8 40 0" fill="${o.beard}" ${S}/>`;
  s += face(o.face || {});
  s += hairFront(o.hairFront || 'bangs', o.hair);
  if (o.hat) s += hat(o.hat, o.hatColor);
  if (o.extra) s += o.extra;
  return s;
}

// ---------- 特殊造型 ----------
const SPECIAL = {
  ganon: () => `<path d="M106 196 Q150 184 194 196 L218 330 Q150 346 82 330 Z" fill="#5a3a6a" ${S}/>` + legs('#5a3a6a', '#3a2a2a') + `<path d="M150 330 L150 196" fill="none" stroke="#c0a040" stroke-width="6"/>` + arms('#4a6aa8', '#4a6aa8', 'out') + item('trident', 'out') +
    `<path d="M78 112 L60 70 L106 96 Z M222 112 L240 70 L194 96 Z" fill="#4a6aa8" ${S}/><ellipse cx="150" cy="138" rx="70" ry="62" fill="#4a6aa8" ${S}/><ellipse cx="150" cy="168" rx="36" ry="26" fill="#e8a0a8" ${S}/><ellipse cx="138" cy="168" rx="6" ry="9" fill="${INK}"/><ellipse cx="162" cy="168" rx="6" ry="9" fill="${INK}"/><path d="M110 182 Q104 160 116 150 M190 182 Q196 160 184 150" fill="#f4f0e0" ${S}/><ellipse cx="122" cy="124" rx="10" ry="7" fill="#ffd84a" ${S}/><ellipse cx="178" cy="124" rx="10" ry="7" fill="#ffd84a" ${S}/><circle cx="122" cy="124" r="3" fill="${INK}"/><circle cx="178" cy="124" r="3" fill="${INK}"/><path d="M96 92 Q150 60 204 92 Q170 80 150 86 Q130 80 96 92 Z" fill="#c0402a" ${S}/>`,
  windfish: () => `<ellipse cx="150" cy="300" rx="130" ry="70" fill="#f4ecd8" ${S} opacity=".95"/><path d="M40 300 Q20 300 22 290" fill="none" ${S}/>` +
    `<path d="M30 200 Q30 130 130 120 Q230 116 262 176 Q284 212 258 236 Q200 270 110 262 Q40 254 30 200 Z" fill="#a8c4e0" ${S}/><path d="M258 190 L296 150 L290 214 Z" fill="#a8c4e0" ${S}/><path d="M60 230 Q140 250 240 228" fill="none" stroke="#e8eef6" stroke-width="10"/><path d="M110 150 Q120 100 170 112 Q150 140 110 150 Z" fill="#e8f0fa" ${S}/><path d="M150 140 Q190 70 240 110 Q200 136 150 140 Z" fill="#e8f0fa" ${S}/><circle cx="66" cy="196" r="8" fill="${INK}"/><circle cx="68" cy="193" r="2.5" fill="#fff"/><path d="M40 214 q14 8 26 4" fill="none" ${S}/><path d="M120 330 q10 -10 20 0 M160 340 q10 -10 20 0" fill="none" stroke="#c8b890" stroke-width="3"/><path d="M76 120 q-6 -20 6 -30 M90 110 q0 -24 14 -30" fill="none" stroke="#bcd" stroke-width="3"/>`,
  kor: () => `<path d="M30 270 Q150 330 270 262 L250 330 Q150 370 54 334 Z" fill="#c8402a" ${S}/><path d="M40 286 Q150 330 262 280" fill="none" stroke="#e8c35a" stroke-width="5"/><path d="M150 270 L150 120" stroke="${INK}" stroke-width="8"/><path d="M150 130 Q200 160 196 240 L150 250 Z" fill="#f4eede" ${S}/>` +
    `<path d="M40 270 Q30 220 50 196 Q42 170 60 150 Q86 132 104 152 Q126 170 112 206 Q100 244 70 276 Z" fill="#d84a2a" ${S}/><path d="M48 150 q-14 -10 -10 -26 q14 4 22 18 M80 140 q-2 -18 10 -26 q10 12 4 30 M106 160 q12 -10 26 -4 q-6 14 -24 14" fill="#e8a040" ${S}/><circle cx="74" cy="176" r="6" fill="#fff" ${S}/><circle cx="76" cy="177" r="3" fill="${INK}"/><path d="M54 206 q10 8 22 2" fill="none" ${S}/><path d="M30 370 q40 -16 80 0 q40 16 80 0 q40 -16 80 0" fill="none" stroke="#6aa8d8" stroke-width="5"/>`,
  ezlo: () => `<path d="M70 300 Q60 170 150 120 Q230 90 270 40 Q262 130 230 200 Q212 260 230 300 Z" fill="#5aa84a" ${S}/><path d="M64 300 Q150 330 236 300 Q240 330 150 344 Q60 330 64 300 Z" fill="#e8d06a" ${S}/><path d="M60 300 Q150 316 240 300" fill="none" stroke="#c8a83a" stroke-width="5"/>` +
    `<ellipse cx="126" cy="222" rx="24" ry="28" fill="#fff8d8" ${S}/><ellipse cx="186" cy="222" rx="24" ry="28" fill="#fff8d8" ${S}/><circle cx="132" cy="226" r="9" fill="${INK}"/><circle cx="180" cy="226" r="9" fill="${INK}"/><circle cx="135" cy="222" r="3" fill="#fff"/><circle cx="183" cy="222" r="3" fill="#fff"/><path d="M110 190 l26 10 M202 190 l-26 10" fill="none" ${S}/><path d="M138 254 L156 296 L176 254 Q156 262 138 254 Z" fill="#f2b23a" ${S}/><path d="M146 272 L166 272" fill="none" ${S}/>`,
  wolf: () => `<path d="M60 250 Q70 200 130 196 L220 200 Q262 210 262 260 L250 330 L226 330 L230 280 L180 284 L176 340 L152 340 L150 280 Q110 276 100 300 L96 340 L72 340 L76 290 Q50 280 60 250 Z" fill="#6a6e78" ${S}/><path d="M66 252 Q20 230 22 190 Q46 230 74 236 Z" fill="#6a6e78" ${S}/>` +
    `<path d="M220 200 Q230 140 196 120 L204 70 L222 110 L236 64 L248 118 Q276 140 290 176 L292 196 Q266 212 240 216 Z" fill="#7a7e88" ${S}/><path d="M276 192 L294 194 L290 204 Z" fill="${INK}"/><path d="M246 160 l12 -4" fill="none" stroke="#7fd0f0" stroke-width="5" stroke-linecap="round"/><path d="M246 160 l12 -4" fill="none" ${S} stroke-width="1.5"/><path d="M200 170 Q230 196 214 226 Q190 216 200 170 Z" fill="#e8e8ee" ${S} opacity=".8"/><rect x="226" y="296" width="28" height="12" rx="4" fill="#8a8a8a" ${S}/><path d="M240 308 l-8 18 l6 6" fill="none" stroke="#8a8a8a" stroke-width="5"/><path d="M110 210 l30 6 M150 206 l30 8" stroke="#4a4e58" stroke-width="5"/>`,
  midna: () => `<path d="M112 230 Q110 300 128 330 L172 330 Q190 300 188 230 Z" fill="#2a2a30" ${S}/><path d="M120 250 Q150 270 180 250 M126 290 Q150 300 174 290" fill="none" stroke="#5ae0d0" stroke-width="5"/><path d="M128 330 L120 356 M172 330 L180 356" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M112 238 Q84 250 80 280 M188 238 Q216 250 220 280" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M112 238 Q84 250 80 280 M188 238 Q216 250 220 280" stroke="#2a2a30" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M180 150 Q250 110 262 40 Q276 70 268 110 Q284 100 292 118 Q276 126 270 140 Q288 150 286 168 Q262 160 250 170 Q262 196 240 214 Q226 180 196 176 Z" fill="#f08a3a" ${S}/><path d="M244 196 Q262 206 256 224" fill="none" ${S}/>` +
    `<circle cx="150" cy="172" r="56" fill="#3a3a44" ${S}/><path d="M104 176 Q150 210 196 176 Q190 226 150 228 Q110 226 104 176 Z" fill="#cfd2c8" ${S}/><ellipse cx="128" cy="176" rx="12" ry="14" fill="#ffe27a" ${S}/><ellipse cx="172" cy="176" rx="12" ry="14" fill="#ffe27a" ${S}/><circle cx="128" cy="178" r="6" fill="#e0402a"/><circle cx="172" cy="178" r="6" fill="#e0402a"/><path d="M138 206 q12 10 24 0" fill="none" ${S}/>` +
    `<path d="M80 150 Q70 90 120 76 L180 76 Q230 90 220 150 Q200 122 150 118 Q100 122 80 150 Z" fill="#4a4a40" ${S}/><path d="M64 130 L80 140 M236 130 L220 140" stroke="${INK}" stroke-width="6"/><circle cx="150" cy="98" r="14" fill="#e86a3a" ${S}/><path d="M110 112 q10 -8 20 0 M170 112 q10 -8 20 0" fill="none" stroke="#5ae0d0" stroke-width="3"/>`,
};

// 迷你林克（用于多人）
const miniLink = (dx, dy, sc, tunicC) => `<g transform="translate(${dx} ${dy}) scale(${sc})">${human({ outfit: tunicC, hair: '#f2d27a', hat: 'cap', hatColor: tunicC, trim: '#f2eee0', item: 'sword', shield: shield(), face: { iris: '#3a6ad0' } })}</g>`;
SPECIAL.links = () => miniLink(-10, 50, .52, '#4a9a4a') + miniLink(134, 50, .52, '#c8402a') + miniLink(-10, 210, .52, '#3a6ac8') + miniLink(134, 210, .52, '#8a4ab0');
SPECIAL.totem = () => miniLink(70, 250, .5, '#4a9a4a').replace('<g ', '<g ') + miniLink(70, 140, .5, '#c8402a') + miniLink(70, 30, .5, '#3a6ac8');

// ---------- 角色表 ----------
const LINK = (extra = {}) => ({ outfit: '#4a9a4a', hair: '#f2d27a', hat: 'cap', hatColor: '#4a9a4a', trim: '#f2eee0', item: 'sword', shield: shield(), face: { iris: '#3a6ad0' }, ...extra });
const ZELDA = (extra = {}) => ({ dress: 'gown', outfit: '#f4c8d8', trim: '#ffffff', hair: '#e8c060', hairBack: 'long', hairFront: 'long', hat: 'tiara', pose: 'pray', face: { iris: '#4a6ad0' }, ...extra });

export const C = {
  'tloz-link': LINK({ item: 'woodsword', shield: woodshield(), hair: '#a8582a' }),
  'tloz-zelda': ZELDA({ hair: '#8a4a2a', outfit: '#f6d0dc' }),
  'tloz-ganon': 'ganon',
  'aol-link': LINK({ face: { eyes: 'stern' }, pose: 'raise', hair: '#a8582a' }),
  'aol-zelda': ZELDA({ face: { eyes: 'closed' }, outfit: '#e8d8f0', trim: '#c8b0e0', hair: '#e8b860' }),
  'aol-dark-link': LINK({ outfit: '#3a3a44', hatColor: '#2a2a34', hair: '#2a2a30', skin: '#8a8a98', trim: '#5a5a6a', face: { eyes: 'glow' }, shield: shield('#2a2a34', '#c0303a'), tights: '#4a4a54', boots: '#2a2a30' }),
  'alttp-link': LINK({ hair: '#f08aa8', item: 'sword' }),
  'alttp-agahnim': { dress: 'robe', outfit: '#9a2a30', trim: '#2a2a34', hair: '#2a2a34', hairFront: 'none', hat: 'shroud', hatColor: '#2a2a34', skin: '#c8d0c8', face: { eyes: 'stern', mouth: 'smirk', noBlush: true }, ears: false, pose: 'out', item: 'staff', beard: '#e8e8e8', extra: `<path d="M120 60 L150 -2 L180 60 Z" fill="#9a2a30" ${S}/>` },
  'alttp-zelda': ZELDA({ outfit: '#d8b0e0', trim: '#f4ecff', hair: '#e8c060' }),
  'la-link': LINK({ item: 'sword', face: { mouth: 'grin' } }),
  'la-marin': { dress: 'gown', outfit: '#f4f0e8', trim: '#e86a5a', hair: '#c8402a', hairBack: 'long', hairFront: 'long', pose: 'pray', face: { iris: '#3a8ac0', eyes: 'closed', mouth: 'smirk' }, extra: `<circle cx="104" cy="104" r="14" fill="#f2a6c0" ${S}/><circle cx="104" cy="104" r="5" fill="#f2c94c"/><path d="M220 90 q8 -10 16 0 M232 72 q8 -10 16 0" fill="none" stroke="#7a5a9a" stroke-width="3"/><circle cx="236" cy="96" r="4" fill="#7a5a9a"/><circle cx="248" cy="78" r="4" fill="#7a5a9a"/>` },
  'la-windfish': 'windfish',
  'oracle-link': LINK({ item: 'rod', pose: 'raise' }),
  'oracle-din': { dress: 'gown', outfit: '#e86a3a', trim: '#f2c94c', hair: '#c8302a', hairBack: 'big', hairFront: 'wild', pose: 'raise', item: 'flower', face: { iris: '#c0603a', mouth: 'grin' }, extra: `<circle cx="150" cy="74" r="8" fill="#f2c94c" ${S}/>` },
  'oracle-nayru': { dress: 'gown', outfit: '#5a8ad8', trim: '#e8f0ff', hair: '#3a5ab0', hairBack: 'long', hairFront: 'long', pose: 'pray', face: { iris: '#3a5ab0', eyes: 'closed' }, extra: `<path d="M206 96 q10 -14 22 -2 q-8 4 -6 14 M222 70 q10 -14 22 -2 q-8 4 -6 14" fill="none" stroke="#3a5ab0" stroke-width="3"/>` },
  'ww-link': LINK({ item: 'baton', shield: '', pose: 'raise', face: { iris: '#3a6ad0', mouth: 'grin' } }),
  'ww-tetra': { outfit: '#f4e8d0', trim: '', belt: '#5a3a24', tights: '#f4e8d0', boots: '#3a2a24', skin: '#e8b88a', hair: '#f2d27a', hairBack: 'pony', hairFront: 'short', sleeve: '#3a6ac0', item: '', pose: 'out', face: { mouth: 'grin', iris: '#3a6a3a' }, extra: `<path d="M110 194 Q150 216 190 194 L170 226 L150 214 L130 226 Z" fill="#d8402a" ${S}/><path d="M228 230 L252 232" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M252 226 L290 210 L262 238 Z" fill="#dfe6ee" ${S}/>` },
  'ww-kor': 'kor',
  'alttp-fs-link': LINK({ face: { mouth: 'grin', iris: '#3a6ad0' } }),
  'alttp-fs-vaati': { dress: 'robe', outfit: '#6a3a9a', trim: '#f4f0ff', skin: '#b8a0d8', hair: '#f4f0ff', hairFront: 'none', hat: 'pointed', hatColor: '#4a2a7a', cape: '#3a2a5a', face: { eyes: 'glow', eyeColor: '#c0303a', mouth: 'smirk', noBlush: true }, ears: false, pose: 'out', item: '' },
  'alttp-fs-zelda': ZELDA({ outfit: '#f6c8d8', trim: '#f2e8a0' }),
  'fsa-links': 'links',
  'fsa-shadow-link': LINK({ outfit: '#3a2a4a', hatColor: '#2a1a3a', hair: '#3a2a4a', skin: '#7a6a8a', trim: '#5a3a6a', face: { eyes: 'glow', mouth: 'smirk', noBlush: true }, shield: shield('#2a1a3a', '#9a3a5a'), tights: '#4a3a5a', boots: '#2a1a2a' }),
  'fsa-ganondorf': { outfit: '#3a3a44', trim: '#c8a040', belt: '#c8a040', skin: '#b88a6a', hair: '#c0402a', hairFront: 'spiky', tights: '#3a3a44', boots: '#2a2a2a', cape: '#7a2a2a', item: 'trident', pose: 'out', face: { eyes: 'stern', mouth: 'smirk', noBlush: true }, extra: `<circle cx="150" cy="96" r="7" fill="#5ac0e0" ${S}/>` },
  'mc-link': LINK({ face: { mouth: 'grin', iris: '#3a6ad0' }, hat: 'cap', hatColor: '#5aa84a', extra: `<ellipse cx="200" cy="84" rx="8" ry="10" fill="#fff8d8" ${S}/><circle cx="202" cy="86" r="4" fill="${INK}"/><path d="M212 96 l14 6 l-14 4 Z" fill="#f2b23a" ${S}/>` }),
  'mc-ezlo': 'ezlo',
  'mc-vaati': { dress: 'robe', outfit: '#f4f0f8', trim: '#7a4ab0', skin: '#f0d8d8', hair: '#c8b0e8', hairFront: 'long', hairBack: '', sleeve: '#7a4ab0', ears: true, pose: 'out', item: 'staff', face: { eyes: 'stern', mouth: 'smirk', iris: '#c0303a' }, extra: `<path d="M170 100 Q214 60 236 96 Q206 90 190 112 Z" fill="#c8b0e8" ${S}/>` },
  'tp-wolf-link': 'wolf',
  'tp-midna': 'midna',
  'tp-zant': { dress: 'robe', outfit: '#3a4a3a', trim: '#c8b06a', skin: '#6a7a6a', hair: '#2a2a2a', hairFront: 'none', ears: false, hat: 'zant', face: { eyes: 'glow', eyeColor: '#ffe27a', mouth: 'none', noBlush: true }, pose: 'out', item: '', extra: `<path d="M74 210 Q40 240 50 300 L96 260 Z M226 210 Q260 240 250 300 L204 260 Z" fill="#2a3a2a" ${S}/>` },
  'st-link': LINK({ hat: 'engineer', hatColor: '#3a5aa8', outfit: '#3a5aa8', trim: '#e8c35a', item: 'flute', shield: '', face: { mouth: 'grin', iris: '#3a6ad0' } }),
  'st-zelda': ZELDA({ outfit: '#f4d8e8', trim: '#fff', extra: `<ellipse cx="150" cy="220" rx="120" ry="170" fill="#bfe8ff" opacity=".22"/>`, face: { iris: '#5a7ad0', mouth: 'smirk' } }),
  'st-cole': { outfit: '#3a3a5a', trim: '#e8e0d0', belt: '#2a2a3a', skin: '#a8b8b0', hair: '#e8e8e8', hairFront: 'short', hat: 'tophat', hatColor: '#2a2a3a', ears: true, tights: '#3a3a5a', boots: '#2a2a2a', face: { eyes: 'stern', mouth: 'smirk', noBlush: true }, item: '', pose: 'down', extra: `<path d="M120 196 L150 186 L180 196 L150 210 Z" fill="#f4f0e8" ${S}/>` },
  'ss-link': LINK({ outfit: '#5aa84a', trim: '#e8e0c0', face: { mouth: 'smirk', iris: '#3a6ad0' } }),
  'ss-zelda': ZELDA({ hat: '', outfit: '#f4d8e0', trim: '#fff8f0', item: 'harp', pose: 'down', face: { mouth: 'grin', iris: '#3a6ad0' }, extra: `<path d="M120 80 Q150 70 180 80" fill="none" stroke="#e8607a" stroke-width="6"/>` }),
  'ss-ghirahim': { outfit: '#f4f4f8', trim: '#c84a5a', belt: '#c84a5a', skin: '#e8e8f0', hair: '#f4f4f8', hairBack: 'longwhite', hairFront: 'longwhite', cape: '#c84a5a', tights: '#f4f4f8', boots: '#e8e8f0', face: { mouth: 'tongue', noBlush: true, eyes: 'stern' }, item: '', pose: 'out', extra: `<path d="M120 266 l10 -14 l10 14 l-10 14 Z M160 266 l10 -14 l10 14 l-10 14 Z M140 296 l10 -14 l10 14 l-10 14 Z" fill="#3a3a5a" ${S} stroke-width="2"/><path d="M124 160 l-6 10 M176 160 l6 10" stroke="#7a5aa8" stroke-width="3"/>` },
  'albw-link': LINK({ outfit: '#4a9a4a', sleeve: '#8a5ab0', face: { mouth: 'grin', iris: '#3a6ad0' } }),
  'albw-ravio': { outfit: '#7a4ab0', trim: '#f2c94c', belt: '#3a2a4a', tights: '#7a4ab0', boots: '#4a2a5a', hair: '#7a4ab0', hairFront: 'none', hat: 'rabbit', hatColor: '#8a5ac0', face: { mouth: 'smirk', iris: '#3a6ad0' }, ears: false, item: '', pose: 'pray', extra: `<g transform="translate(206 70)"><ellipse cx="0" cy="0" rx="16" ry="12" fill="#f4f4f4" ${S}/><path d="M12 -2 l10 3 l-10 3 Z" fill="#f2b23a" ${S}/><circle cx="4" cy="-3" r="2" fill="${INK}"/></g>` },
  'albw-yuga': { dress: 'robe', outfit: '#e8a8c8', trim: '#f2c94c', skin: '#f4f0f4', hair: '#e8f0a8', hairBack: 'long', hairFront: 'longwhite', sleeve: '#d888b8', item: 'brush', pose: 'out', face: { mouth: 'smirk', eyes: 'stern', noBlush: true }, extra: `<path d="M110 196 Q150 230 190 196" fill="none" stroke="#f2c94c" stroke-width="8"/><path d="M100 64 Q150 40 200 64 L190 84 Q150 70 110 84 Z" fill="#f2c94c" ${S}/>` },
  'tfh-link': 'totem',
  'tfh-styla': { outfit: '#2a2a30', trim: '#4a4a54', belt: '#2a2a30', tights: '#2a2a30', boots: '#2a2a30', hair: '#f2d27a', hairBack: 'long', hairFront: 'long', hat: 'tiara', face: { mouth: 'none', iris: '#3a6ad0', eyes: 'closed' }, item: '', pose: 'pray', extra: `<path d="M134 176 q16 -8 32 0" fill="none" ${S}/>` },
  'tfh-lady': { dress: 'gown', outfit: '#c83a8a', trim: '#2a2a30', hair: '#2a2a40', hairBack: 'big', hairFront: 'wild', skin: '#f4e0e8', face: { mouth: 'smirk', eyes: 'stern', noBlush: true }, pose: 'out', item: 'rod', extra: `<path d="M84 90 Q150 20 216 90 L210 70 Q150 6 90 70 Z" fill="#f2c94c" ${S}/>` },
  'botw-link': LINK({ hat: '', outfit: '#4a78c8', trim: '#f2eee0', belt: '#6a4a2a', tights: '#8a6a4a', boots: '#5a3a24', hairBack: 'pony', hairFront: 'bangs', hair: '#c8a050', face: { iris: '#3a6ad0' }, shield: shield('#3a5aa8', '#e8c35a') }),
  'botw-zelda': ZELDA({ hat: '', dress: '', outfit: '#3a5aa8', trim: '#f2eee0', tights: '#f2eee0', boots: '#6a4a2a', hairBack: 'braid', hairFront: 'bob', hair: '#e8c060', item: 'slate', pose: 'down', face: { iris: '#3a8a5a' } }),
  'botw-mipha': { dress: 'gown', outfit: '#d8505a', trim: '#4a78c8', skin: '#e8606a', hair: '#e8606a', hairFront: 'none', hairBack: '', ears: false, item: 'trident', pose: 'out', face: { iris: '#e8c35a' }, extra: `<path d="M94 140 Q80 60 150 56 Q220 60 206 140 Q200 190 230 236 Q200 230 190 180 Q150 196 110 180 Z" fill="#d8505a" ${S} opacity=".35"/><path d="M100 110 Q150 40 200 110 Q230 150 242 220 Q206 200 196 140 Q150 100 104 140 Z" fill="#e8606a" ${S}/><path d="M110 196 Q150 212 190 196" fill="none" stroke="#e8e8f0" stroke-width="8"/>` },
  'totk-link': LINK({ hat: '', outfit: '#3a6a5a', trim: '#c8a050', belt: '#5a3a24', tights: '#5a4a3a', boots: '#4a3a2a', hairBack: 'pony', hairFront: 'bangs', hair: '#c8a050', sleeve: '#3a6a5a', shield: '', face: { iris: '#3a6ad0' }, extra: `<path d="M188 206 Q206 236 210 266" fill="none" stroke="#2a5a4a" stroke-width="19" stroke-linecap="round"/><path d="M196 230 l10 4 M200 250 l10 2" stroke="#7fe8c8" stroke-width="4"/>` }),
  'totk-zelda': ZELDA({ hat: '', dress: '', outfit: '#3a5aa8', trim: '#f2eee0', tights: '#5a4a3a', boots: '#6a4a2a', hairBack: '', hairFront: 'bob', hair: '#e8c060', cape: '#5a7ac8', item: '', pose: 'down', face: { iris: '#3a8a5a', mouth: 'smirk' } }),
  'totk-ganondorf': { outfit: '#2a2a30', trim: '#c8a040', belt: '#c8a040', skin: '#8a6a5a', hair: '#c0302a', hairFront: 'spiky', hairBack: 'long', tights: '#2a2a30', boots: '#1a1a1a', cape: '#3a1a1a', item: '', pose: 'down', face: { eyes: 'glow', mouth: 'smirk', noBlush: true }, ears: false, extra: `<path d="M86 196 Q110 180 128 196 L120 220 Q96 216 86 196 Z M214 196 Q190 180 172 196 L180 220 Q204 216 214 196 Z" fill="#4a4a50" ${S}/><circle cx="150" cy="92" r="7" fill="#e83a3a" ${S}/>` },
};

export function svgFor(id, i) {
  const c = C[id];
  if (!c) throw new Error('no char ' + id);
  const body = typeof c === 'string' ? SPECIAL[c]() : human(c);
  return wrap(body, 3 + i * 7);
}
