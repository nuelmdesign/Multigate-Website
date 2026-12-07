"""Inline each page (index, about, licences) with all its CSS, JS, fonts, images and videos into one self-contained HTML file."""
import re, base64, os, sys
ROOT = '/home/user/Multigate-Website/'
OUT = os.environ.get('BUNDLE_OUT', '/tmp/multigate-bundle/')
os.makedirs(OUT, exist_ok=True)
M = {'svg': 'image/svg+xml', 'png': 'image/png', 'webp': 'image/webp', 'woff2': 'font/woff2', 'ttf': 'font/ttf', 'mp4': 'video/mp4', 'jpg': 'image/jpeg'}
os.chdir(ROOT)
def uri(p):
    return 'data:%s;base64,%s' % (M[p.rsplit('.', 1)[1]], base64.b64encode(open(p, 'rb').read()).decode())
PATH = re.compile(r'assets/pf/[A-Za-z0-9_\-/]+\.(?:png|svg|webp)')
def inline_js(txt, video=False):
    txt = PATH.sub(lambda m: uri(m.group(0)), txt)
    return txt
def build(page, out):
    h = open(page).read()
    fonts = re.sub(r'url\(\.\./fonts/([^)]+)\)', lambda m: 'url(%s)' % uri('assets/fonts/' + m.group(1)), open('assets/pf/fonts.css').read())
    h = h.replace('<link rel="stylesheet" href="assets/pf/fonts.css">', '<style>' + fonts + '</style>')
    for m in re.findall(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">', h):
        h = h.replace('<link rel="stylesheet" href="%s">' % m, '<style>' + open(m).read() + '</style>')
    for m in re.findall(r'<script src="(assets/[^"]+\.js)"></script>', h):
        js = open(m).read()
        pre = ''
        if m.endswith('motion.js'):
            pre = '<script>window.PF_CASH="%s";window.PF_FX="%s"</script>' % (uri('assets/pf/cash.mp4'), uri('assets/pf/fxmap.mp4'))
        h = h.replace('<script src="%s"></script>' % m, pre + '<script>' + inline_js(js).replace('</script', '<\\/script') + '</script>')
    h = re.sub(r'(src="|url\()(assets/pf/[^")\s]+)', lambda m: m.group(1) + uri(m.group(2)), h)
    left = len(re.findall(r'assets/(?!fonts)', h))
    open(out, 'w').write(h)
    print(out, len(h) // 1024, 'KB; leftover asset refs:', left)
for page, name in (('index.html', 'index.html'), ('about.html', 'about.html'), ('licences.html', 'licences.html'), ('blog.html', 'blog.html'), ('article.html', 'article.html')):
    build(page, OUT + name)
