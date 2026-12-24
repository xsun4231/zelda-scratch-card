"""重建 xhs/src/fonts/noto-serif-sc.woff2（只含本页用到的字）。改了界面文字或角色介绍后运行：
python xhs/subset_font.py "NotoSerifSC[wght].ttf"
字体源：https://github.com/google/fonts/tree/main/ofl/notoserifsc    需要：pip install fonttools brotli
"""
import subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
page = (ROOT / 'card/index.html').read_text(encoding='utf-8')
text = page[page.index('const G=['):page.index('const ALL=')] + ''.join(
    f.read_text(encoding='utf-8') for f in (ROOT / 'xhs/src').iterdir() if f.suffix in ('.html', '.js'))
chars = ''.join(sorted({c for c in text if ord(c) > 126})) + ''.join(map(chr, range(32, 127))) + '？！，。、：；“”（）《》「」·—…＆／'
out = ROOT / 'xhs/src/fonts/noto-serif-sc.woff2'
out.parent.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as d:
    (Path(d) / 'c.txt').write_text(chars, encoding='utf-8')
    run = lambda *a: subprocess.run([sys.executable, '-m', *a], check=True)
    run('fontTools.varLib.instancer', sys.argv[1], 'wght=500:900', '-o', f'{d}/v.ttf', '-q')
    run('fontTools.subset', f'{d}/v.ttf', f'--text-file={d}/c.txt', '--flavor=woff2', f'--output-file={out}')
print('ok', out.stat().st_size, 'bytes,', len(set(chars)), 'chars')
