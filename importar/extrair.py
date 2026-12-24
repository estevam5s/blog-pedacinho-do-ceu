import re,json,glob,os,sys
from bs4 import BeautifulSoup as B
R='/Volumes/AndroidEmu/web/verc/blog-pedacinho/'
def t(n): return re.sub(r'\s+',' ',n.get_text(' ',strip=True)) if n else ''
o=[]
for f in sorted(glob.glob(R+'src/pages/*/index.html')):
    s=B(open(f).read(),'html.parser');slug=f.split('/')[-2]
    h=s.select_one('.post-header') or s
    img=[ (i.get('src'),i.get('srcset','')[:80]) for i in (s.select('.post-header img') or [])]
    c=s.select_one('.post-content')
    m=lambda p:(s.find('meta',attrs={'property':p}) or {}).get('content')
    print(slug,'|',t(s.select_one('.post-title')),'|',t(s.select_one('.post-excerpt'))[:80],'| tags',[t(a) for a in h.select('.global-tags a')],'| ',[t(a) for a in h.select('.global-meta-content')],[x.get('datetime') for x in s.select('time')][:2],'| img',img[:2],'| og',m('og:image'),m('article:published_time'),'| tam',len(t(c)),sorted({x.name+('.'+'.'.join(x.get('class',[])) if x.get('class') else '') for x in c.find_all(True)}))
