"""重建 card/index.html 里嵌入的思源宋体子集。
用法：python tools/rebuild_font.py NotoSerifSC[wght].ttf
字体源：https://github.com/google/fonts/tree/main/ofl/notoserifsc
需要：pip install fonttools brotli
"""
import re, sys, base64, subprocess, tempfile, os
src = sys.argv[1]
page = os.path.join(os.path.dirname(__file__), '..', 'card', 'index.html')
s = open(page, encoding='utf-8').read()
i = s.index('<style>@font-face'); j = s.index('</style>', i)
body = s[:i] + s[j:]
chars = ''.join(sorted(set(c for c in body if ord(c) > 127))) + ''.join(chr(k) for k in range(32, 127)) + '？！，。、：；“”（）《》·—…＆／'
with tempfile.TemporaryDirectory() as d:
    open(f'{d}/c.txt', 'w', encoding='utf-8').write(chars)
    subprocess.run(['fonttools', 'varLib.instancer', src, 'wght=500:900', '-o', f'{d}/v.ttf', '-q'], check=True)
    subprocess.run(['pyftsubset', f'{d}/v.ttf', f'--text-file={d}/c.txt', '--flavor=woff2', f'--output-file={d}/o.woff2', '--layout-features=*'], check=True)
    data = open(f'{d}/o.woff2', 'rb').read()
blocks = re.findall(r'@font-face\s*\{[^}]*\}', s[i:j])
noto = ("@font-face {\n  font-family: 'Noto Serif SC';\n  font-style: normal;\n  font-weight: 500 900;\n  font-display: block;\n"
        "  src: url(data:font/woff2;base64," + base64.b64encode(data).decode() + ") format('woff2');\n}")
s = s[:i] + '<style>' + '\n'.join([noto] + [b for b in blocks if 'Noto Serif SC' not in b]) + s[j:]
open(page, 'w', encoding='utf-8').write(s)
print('ok', len(data), 'bytes,', len(chars), 'chars')
