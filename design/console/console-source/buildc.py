import base64
s=open('console.src.html').read()
m={'__IT400__':'inter-tight-latin-400-normal.woff2','__IT700__':'inter-tight-latin-700-normal.woff2','__IT900__':'inter-tight-latin-900-normal.woff2','__JB400__':'jetbrains-mono-latin-400-normal.woff2','__JB700__':'jetbrains-mono-latin-700-normal.woff2'}
R='/home/claude/reel/'
for k,v in m.items():
    d='pkg-fontsource-inter-tight-5.3.0' if 'inter' in v else 'pkg-fontsource-jetbrains-mono-5.3.0'
    s=s.replace(k,base64.b64encode(open(f'{R}{d}/files/{v}','rb').read()).decode())
tun=open('tunnel.js').read().replace("({ 0: 14, 1: 8, 2: 7 })","({ 0: 7, 1: 4, 2: 3.5 })")
s=s.replace('__TUNNEL__',tun).replace('__DATA__',open('data.json').read().replace('</','<\\/'))
open('krishanu-console.html','w').write(s); print(len(s))
