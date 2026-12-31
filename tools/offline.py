"""Export the application as a single local HTML file."""
from pathlib import Path
import base64
import re
import sys

root = Path(__file__).resolve().parents[1]
def read(name):
    return (root / name).read_text(encoding='utf8')

html = re.sub(r'\?v=\d+', '', read('index.html'))
for name in re.findall(r'<script src="([a-zA-Z0-9_-]+\.js)"></script>', html):
    html = html.replace(f'<script src="{name}"></script>', '<script>' + read(name) + '</script>')
html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + read('style.css') + '</style>')
html = html.replace('icon.svg', 'data:image/svg+xml;base64,' + base64.b64encode(read('icon.svg').encode()).decode())
Path(sys.argv[1]).write_text(html, encoding='utf8')
