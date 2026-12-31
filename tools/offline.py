"""Export the application as a single local HTML file."""
from pathlib import Path
import base64
import sys

root = Path(__file__).resolve().parents[1]
def read(name):
    return (root / name).read_text(encoding='utf8')

html = read('index.html').replace('?v=16', '')
for name in ['app.js', 'data.js', 'methods.js', 'lessons.js', 'solutions.js', 'diagrams.js', 'choices.js','questions.js','guides.js']:
    html = html.replace(f'<script src="{name}"></script>', '<script>' + read(name) + '</script>')
html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + read('style.css') + '</style>')
html = html.replace('icon.svg', 'data:image/svg+xml;base64,' + base64.b64encode(read('icon.svg').encode()).decode())
Path(sys.argv[1]).write_text(html, encoding='utf8')
