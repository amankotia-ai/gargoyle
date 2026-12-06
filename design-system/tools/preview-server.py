import http.server, json, os, re, sys, urllib.parse
DS = sys.argv[1]; PORT = int(sys.argv[2])
BLOBS = {
 '0aa7fbc1963ea649e2ecda20c2617b0a': 'assets/Logos/gargoyle-mark-ink.svg',
 '39ebcfbd078e9cde9dac180a5f48fa3a': 'assets/Logos/gargoyle-wordmark-ink.svg',
 '745a61ca8bf382a80f92444de42d088d': 'assets/Logos/gargoyle-mark-light.svg',
 '880821bebb3112b47d0d0de1c11eda2c': 'assets/Logos/gargoyle-wordmark-light.svg'}
def tokens_css():
  t = json.load(open(os.path.join(DS, 'tokens.json')))
  themes = [x['id'] for x in t['color']['themes']]
  def val(v, th): return v.get(th, v.get(themes[0])) if isinstance(v, dict) else v
  out = []
  for i, th in enumerate(themes):
    sel = ':root, [data-theme="%s"]' % th if i == 0 else '[data-theme="%s"]' % th
    decl = ['--%s: %s;' % (x['name'], val(x['value'], th)) for x in t['color']['tokens']]
    decl += ['--%s: %s;' % (x['name'], val(x['value'], th)) for x in t.get('shadow', {}).get('tokens', [])]
    out.append('%s { %s }' % (sel, ' '.join(decl)))
  decl = []
  for fam in ('spacing', 'radius', 'blur', 'zIndex'):
    decl += ['--%s: %s;' % (x['name'], x['value']) for x in t.get(fam, {}).get('tokens', [])]
  decl += ['--font-%s: %s;' % (k, v) for k, v in t['type']['families'].items()]
  out.append(':root { %s }' % ' '.join(decl))
  for g in t['type']['groups']:
    for st in g['styles']:
      out.append('.%s { font-family: var(--font-%s); font-size: %s; line-height: %s; font-weight: %s; letter-spacing: %s; }' % (st['name'], g['family'], st['fontSize'], st['lineHeight'], st['fontWeight'], st.get('letterSpacing', 'normal')))
  return '\n'.join(out)
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(self, *a): pass
  def send(self, body, ctype):
    b = body.encode() if isinstance(body, str) else body
    self.send_response(200); self.send_header('Content-Type', ctype); self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(b)
  def do_GET(self):
    u = urllib.parse.urlparse(self.path); q = urllib.parse.parse_qs(u.query)
    if u.path.startswith('/_blob/'):
      f = BLOBS.get(u.path.split('/')[-1]); 
      if not f: self.send_error(404); return
      return self.send(open(os.path.join(DS, f), 'rb').read(), 'image/svg+xml' if f.endswith('.svg') else 'image/png')
    m = re.match(r'^/p/([A-Za-z]+)$', u.path)
    if m:
      theme = q.get('theme', ['light'])[0]
      src = open(os.path.join(DS, 'components', m.group(1), 'preview.html')).read()
      width = re.search(r'width=(\d+)', src.splitlines()[0]); w = width.group(1) if width else '960'
      html = ('<!DOCTYPE html><html data-theme="%s"><head><meta charset="utf-8"><style>%s</style>'
              '<link rel="stylesheet" href="/ds/components/bundle.css"><script src="/ds/components/bundle.js"></script>'
              '<style>body{width:%spx}%s</style></head><body>%s</body></html>') % (theme, tokens_css(), w, '*,*::before,*::after{transition:none!important;animation:none!important}' if q.get('static') else '', src)
      return self.send(html, 'text/html; charset=utf-8')
    if u.path.startswith('/scene/'):
      return self.send(open(os.path.join(DS, u.path[1:]), 'rb').read(), 'application/javascript')
    if u.path.startswith('/ds/'):
      f = os.path.join(DS, u.path[4:])
      return self.send(open(f, 'rb').read(), 'text/css' if f.endswith('.css') else 'application/javascript' if f.endswith('.js') else 'application/octet-stream')
    if u.path == '/':
      comps = sorted(d for d in os.listdir(os.path.join(DS, 'components')) if os.path.isdir(os.path.join(DS, 'components', d)))
      return self.send('<ul>' + ''.join('<li><a href="/p/%s">%s</a> <a href="/p/%s?theme=dark">dark</a></li>' % (c, c, c) for c in comps) + '</ul>', 'text/html')
    self.send_error(404)
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
