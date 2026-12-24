"""打包小红书小工具版：python xhs/build.py
素材和角色数据都取自 card/（单一来源），页面代码在 xhs/src/，不读写 douyin-card/。
产物：xhs/dist/（可直接打开试玩）和 xhs/release/zelda-scratch-minitool.zip（上传创服平台）。
需要：pip install pillow
"""
import io, re, shutil, sys, zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CARD, SRC, DIST = ROOT / 'card', ROOT / 'xhs/src', ROOT / 'xhs/dist'
ZIP = ROOT / 'xhs/release/zelda-scratch-minitool.zip'
page = (CARD / 'index.html').read_text(encoding='utf-8')


def cut(start, end):
    i = page.index(start)
    return page[i:page.index(end, i)]


# ---------- 1. 页面代码 ----------
shutil.rmtree(DIST, ignore_errors=True)
assets = DIST / 'assets'
for d in ('img', 'frames', 'fonts'):
    (assets / d).mkdir(parents=True)
shutil.copy(SRC / 'index.html', DIST)
for f in ('app.css', 'app.js', 'xhs.js', 'sound.js'):
    shutil.copy(SRC / f, assets)

# ---------- 2. 角色数据 ----------
frames = re.search(r'const FR=\{.*?\};\s*const FRM=\{.*?\}', page, re.S).group(0)
(assets / 'data.js').write_text(
    '(function(){\n' + cut('const G=[', 'const ALL=') + frames + ';\nwindow.ZC={G:G,M:M,W:W,FR:FR,FRM:FRM};\n})()\n', encoding='utf-8')

# ---------- 3. 图片：角色图重压 webp，封面统一 300×400 ----------
def webp(src, dst, box, q):
    im = Image.open(src)
    im = im.convert('RGBA' if 'A' in im.getbands() or im.mode == 'P' else 'RGB')
    im.thumbnail(box, Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'webp', quality=q, method=4)
    small = src.suffix == '.webp' and src.stat().st_size <= buf.tell()
    dst.write_bytes(src.read_bytes() if small else buf.getvalue())

jobs = [(f, assets / 'img' / f.name, (560, 560), 76) for f in sorted((CARD / 'img').glob('*.webp'))]
jobs += [(f, assets / 'img' / (f.stem + '.webp'), (300, 400), 78) for f in sorted((CARD / 'img').glob('cover-*.jpg'))]
with ThreadPoolExecutor() as pool:
    list(pool.map(lambda j: webp(*j), jobs))
for f in sorted((CARD / 'frames').glob('*.webp')):
    shutil.copy(f, assets / 'frames')

# ---------- 4. 字体：思源宋体子集（用 subset_font.py 重建） ----------
shutil.copy(SRC / 'fonts/noto-serif-sc.woff2', assets / 'fonts')

# ---------- 5. 检查 ----------
errors = []
files = sorted(p for p in DIST.rglob('*') if p.is_file())
rel = lambda p: p.relative_to(DIST).as_posix()
names = {rel(p) for p in files}
html = (DIST / 'index.html').read_text(encoding='utf-8')
text = {rel(p): p.read_text(encoding='utf-8') for p in files if p.suffix in ('.html', '.css', '.js')}
for p in files:
    if p.suffix not in ('.html', '.css', '.js', '.webp', '.woff2'):
        errors.append(f'不支持的文件类型：{rel(p)}')
for ref in re.findall(r'(?:src|href)="([^"#]+)"', html):
    if not ref.startswith('./') or ref[2:] not in names:
        errors.append(f'index.html 引用有问题：{ref}')
if re.search(r'<script(?![^>]*\bsrc=)', html) or re.search(r'\son[a-z]+=', html):
    errors.append('index.html 有内联脚本或行内事件')
ids = re.findall(r"\['([\w-]+)','", text['assets/data.js'])
games = re.findall(r"\{id:'([\w-]+)',t:'[^']*',en:(?:'[^']*'|\"[^\"]*\"),y:\d+,p:", text['assets/data.js'])
for need in [f'assets/img/{i}.webp' for i in ids] + [f'assets/img/cover-{i}.webp' for i in games]:
    if need not in names:
        errors.append(f'缺图片：{need}')
BANNED = ('fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'geolocation', 'navigator.clipboard', 'execCommand', 'eval(',
          'new Function', 'WebAssembly', 'window.open', 'window.prompt', 'Worker(', 'requestFullscreen', '.download', '_blank', '<iframe', '<form')
CSS_NEW = (r'(?<!grid-)\bgap\s*:', r'aspect-ratio', r'\b(min|max|clamp)\(', r'[;{]\s*inset\s*:', r':has\(', r'@container', r'light-dark', r'\d(dvh|svh|cqi)\b')
for name, s in text.items():
    errors += [f'{name}：禁用能力 {b}' for b in BANNED if b in s]
    errors += [f'{name}：外部地址 {u}' for u in re.findall(r'https?://[^\s"\')]+', re.sub(r'^\s*//.*$', '', s, flags=re.M))]
    if name.endswith('.css'):
        css = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
        errors += [f'{name}：Chrome 61 不支持 {r}' for r in CSS_NEW if re.search(r, css)]
if errors:
    print('\n'.join('✘ ' + e for e in errors))
    sys.exit(1)

# ---------- 6. zip（index.html 在根目录，固定时间戳） ----------
ZIP.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for p in sorted(files, key=lambda p: (rel(p) != 'index.html', rel(p))):
        info = zipfile.ZipInfo(rel(p), (2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, p.read_bytes())
print(f'✔ {len(files)} 个文件，{len(ids)} 个角色，{len(games)} 部作品，zip {ZIP.stat().st_size / 1024 / 1024:.2f} MB（上限 10 MB）')
