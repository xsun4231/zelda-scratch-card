const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PW_CORE || 'playwright-core');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'douyin-card', '.tmp', 'gen');
fs.mkdirSync(OUT, { recursive: true });
const html = fs.readFileSync(path.join(ROOT, 'card', 'index.html'), 'utf8');
const fontCss = html.slice(html.indexOf('<style>') + 7, html.indexOf('</style>'));

const TRI = `
const TF=[[100,6,148,88,52,88],[52,88,100,170,4,170],[148,88,196,170,100,170]],HL=[[100,14,124,55,78,55],[52,96,76,137,30,137],[148,96,172,137,126,137]];
function tri(ctx,cx,cy,sz,fill,stroke,hl){const k=sz/200;ctx.save();ctx.translate(cx-100*k,cy-88*k);ctx.scale(k,k);ctx.lineJoin='round';
 for(const p of TF){ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);ctx.lineTo(p[4],p[5]);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke()}}
 if(hl){const sg=ctx.createLinearGradient(0,0,200,176);sg.addColorStop(0,'rgba(255,255,255,.55)');sg.addColorStop(.5,'rgba(255,255,255,0)');ctx.fillStyle=sg;for(const p of HL){ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);ctx.lineTo(p[4],p[5]);ctx.closePath();ctx.fill()}}
 ctx.restore()}
function goldTri(ctx,cx,cy,sz){const g=ctx.createLinearGradient(0,cy-sz*.44,0,cy+sz*.44);g.addColorStop(0,'#fff3b0');g.addColorStop(.45,'#f2c94c');g.addColorStop(1,'#b8862b');
 ctx.shadowColor='rgba(90,60,10,.45)';ctx.shadowBlur=sz*.05;ctx.shadowOffsetY=sz*.015;tri(ctx,cx,cy,sz,g,'#7a5418',true);ctx.shadowColor='transparent'}
`;

const pages = {
  foil: { w: 648, h: 854, js: `
const w=W,h=H,gr=ctx.createLinearGradient(0,0,w,h);
gr.addColorStop(0,'#c9ccd6');gr.addColorStop(.45,'#f4f5f9');gr.addColorStop(.55,'#b6bac6');gr.addColorStop(1,'#e2e4ea');
ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
for(let y=40,r=0;y<h+40;y+=66,r++)for(let x=(r%2)*55-18;x<w+40;x+=110)tri(ctx,x,y,33,'rgba(110,116,138,.16)');
const cx=w/2,cy=h*.42,sz=Math.min(w,h)*.56,halo=ctx.createRadialGradient(cx,cy,0,cx,cy,sz*.95);
halo.addColorStop(0,'rgba(242,201,76,.5)');halo.addColorStop(.45,'rgba(242,201,76,.14)');halo.addColorStop(1,'rgba(242,201,76,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
goldTri(ctx,cx,cy,sz);
ctx.textAlign='center';ctx.fillStyle='#4a5068';ctx.font='900 56px "Noto Serif SC",serif';ctx.fillText('刮开看看',cx,cy+sz*.44+82);
ctx.font='500 28px "Noto Serif SC",serif';ctx.fillStyle='#5d6478';ctx.fillText('今天的你是哪位海拉鲁居民？',cx,cy+sz*.44+128);
` },
  icon: { w: 512, h: 512, js: `
const g=ctx.createRadialGradient(256,200,20,256,256,380);g.addColorStop(0,'#2b3b74');g.addColorStop(.6,'#16203f');g.addColorStop(1,'#0c1229');
ctx.fillStyle=g;ctx.fillRect(0,0,512,512);
const halo=ctx.createRadialGradient(256,270,0,256,270,240);halo.addColorStop(0,'rgba(255,233,168,.55)');halo.addColorStop(1,'rgba(255,233,168,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,512,512);
goldTri(ctx,256,268,330);
ctx.fillStyle='#fff';[[90,96,5],[420,120,4],[70,400,3],[440,420,5],[256,60,3]].forEach(([x,y,r])=>{ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,y-r*3);ctx.lineTo(x+r,y-r);ctx.lineTo(x+r*3,y);ctx.lineTo(x+r,y+r);ctx.lineTo(x,y+r*3);ctx.lineTo(x-r,y+r);ctx.lineTo(x-r*3,y);ctx.lineTo(x-r,y-r);ctx.closePath();ctx.fill()});ctx.globalAlpha=1;
` },
};

const scene = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1229"/><stop offset=".55" stop-color="#25356b"/><stop offset="1" stop-color="#5c4a7a"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
<radialGradient id="tglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f2c94c" stop-opacity=".35"/><stop offset="1" stop-color="#f2c94c" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="450" fill="url(#sky)"/>
${Array.from({ length: 120 }, (_, i) => `<circle cx="${(i * 137.5) % 800}" cy="${(i * 71.3) % 300}" r="${i % 5 ? .8 : 1.6}" fill="#fff" opacity="${.3 + (i % 7) / 10}"/>`).join('')}
<circle cx="620" cy="90" r="90" fill="url(#glow)"/><circle cx="620" cy="90" r="28" fill="#fff4cf"/>
<ellipse cx="400" cy="250" rx="260" ry="120" fill="url(#tglow)"/>
<path d="M0 300 Q120 240 240 285 T480 268 T800 278 V450 H0z" fill="#2d3a6e"/>
<path d="M330 286 v-38 h10 v-14 h8 v14 h12 v-30 h8 v-10 h6 v10 h8 v30 h12 v-14 h8 v14 h10 v38z" fill="#1f2a55"/>
<path d="M0 345 Q160 300 320 338 T640 325 T800 338 V450 H0z" fill="#22305c"/>
<path d="M0 395 Q200 365 400 390 T800 383 V450 H0z" fill="#16203f"/>
<path d="M560 345 l20-60 20 60z M590 345 l14-42 14 42z M120 352 l16-48 16 48z" fill="#1a2550"/>
</svg>`;

(async () => {
  const exe = path.join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1217', 'chrome-win64', 'chrome.exe');
  const b = await chromium.launch({ executablePath: exe });
  const p = await b.newPage();
  for (const [name, { w, h, js }] of Object.entries(pages)) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><head><style>${fontCss}</style></head><body style="margin:0"><canvas id="c" width="${w}" height="${h}"></canvas>
<script>${TRI}</script></body></html>`);
    await p.evaluate(async () => { await document.fonts.load('900 56px "Noto Serif SC"'); await document.fonts.load('500 28px "Noto Serif SC"'); });
    await p.evaluate(([w, h, js]) => { const c = document.getElementById('c'), ctx = c.getContext('2d'); new Function('ctx', 'W', 'H', 'tri', 'goldTri', js)(ctx, w, h, window.tri, window.goldTri); }, [w, h, js]);
    await p.locator('#c').screenshot({ path: path.join(OUT, `${name}.png`) });
  }
  await p.setViewportSize({ width: 2560, height: 1440 });
  await p.setContent(`<html><body style="margin:0">${scene(2560, 1440)}</body></html>`);
  await p.screenshot({ path: path.join(OUT, 'hyrule-night-hero-16x9.jpg'), type: 'jpeg', quality: 92 });
  await b.close();
  console.log('ok', fs.readdirSync(OUT));
})();
