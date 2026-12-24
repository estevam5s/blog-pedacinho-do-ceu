import re,json,glob,os,io,sys,urllib.request,urllib.parse,datetime,hashlib
from bs4 import BeautifulSoup as B
from PIL import Image,ImageOps
R='/Volumes/AndroidEmu/web/verc/blog-pedacinho/'
E=dict(l.strip().split('=',1) for l in open('/Volumes/AndroidEmu/web/blog/.env'))
def bd(m,c,d=None,pref='return=representation'):
    r=urllib.request.Request(E['SUPABASE_URL']+'/rest/v1/'+c,method=m,data=json.dumps(d).encode() if d is not None else None,headers={'apikey':E['SUPABASE_ANON_KEY'],'Authorization':'Bearer '+E['BLOG_JWT'],'Content-Type':'application/json','Prefer':pref})
    try: x=urllib.request.urlopen(r,timeout=60).read(); return json.loads(x) if x else None
    except urllib.error.HTTPError as e: print(m,c[:80],e.code,e.read()[:300]); raise
if '--limpar' in sys.argv:
    for t in ['blog_posts','blog_tags','blog_autores','blog_midia','blog_aparencia','blog_desvios']: bd('DELETE',t+('?id=not.is.null'),pref='return=minimal')
t=lambda n: re.sub(r'\s+',' ',n.get_text(' ',strip=True)).replace(' .','.').replace(' ,',',') if n else ''
midia={}; faltou=set()
def achar(*cs):
    for c in cs:
        if not c: continue
        for p in re.split(r',\s+|\s+',c.strip()):
            if not re.search(r'\.(jpe?g+|png|webp|avif)$',p,re.I): continue
            q=re.sub(r'jpgg+$','jpg',re.sub(r'jpegeg$','jpeg',re.sub(r'^https?://[^/]+','',p))).lstrip('/')
            for k in [q,q.replace('content/public/','public/'),re.sub(r'images/size/w\d+/','images/',q)]:
                if os.path.exists(R+k): return k
    return None
def subir(k,alt=''):
    if k in midia: return midia[k]
    i=ImageOps.exif_transpose(Image.open(R+k)); i=i.convert('RGBA' if i.mode in('RGBA','P','LA') else 'RGB'); i.thumbnail((1800,1800))
    b=io.BytesIO(); i.save(b,'WEBP',quality=82,method=6); c=i.convert('RGB').resize((1,1)).getpixel((0,0))
    x=bd('POST','blog_midia?select=id,largura,altura',{'nome':os.path.basename(k),'tipo':'image/webp','largura':i.width,'altura':i.height,'tamanho':b.tell(),'alt':alt,'cor':'#%02x%02x%02x'%c,'dados':'\\x'+b.getvalue().hex()})[0]
    midia[k]=x; return x
ALT={'praia':'Praia do Pântano do Sul','clientes':'Clientes no salão do restaurante','restaurante':'Fachada do Pedacinho do Céu','dona':'Dona Zenaide','zenaide':'Dona Zenaide com quepe de comandante','estevam':'Estevam Souza','pesca':'Pesca da tainha na praia','familia':'Família do Pedacinho do Céu','natureza':'Morros e mar do Pântano do Sul','menu':'Cardápio do restaurante'}
altde=lambda k: ALT.get(re.sub(r'\..*','',os.path.basename(k)),'')
estevam=subir('public/img/estevam.png','Estevam Souza')
au=bd('POST','blog_autores',{'nome':'Estevam Souza','slug':'estevam','cidade':'Florianópolis','site':'https://www.estevamsouza.com.br','bio':t(B(open(R+'src/author/estevam/index.html').read(),'html.parser').select_one('.post-excerpt, .global-excerpt')),'foto':estevam['id']})[0]
tags={}
for n,(s,nome,img) in enumerate([('pesca','Pesca','pesca'),('natureza','Natureza','natureza'),('historia','História','historia'),('lendas','Lendas','artesanato'),('praia','Praia','praia'),('gastronomia','Gastronomia','gastronomia'),('familia','Família','familia'),('cardapio','Cardápio','menu')]):
    d=t(B(open(R+f'src/tag/{s}/index.html').read(),'html.parser').select_one('.post-excerpt, .global-excerpt'))
    k=f'public/img/{img}.jpg'; tags[s]=bd('POST','blog_tags',{'nome':nome,'slug':s,'ordem':n,'popular':s!='cardapio','descricao':d if len(d)<300 else '','capa':subir(k,altde(k))['id']})[0]['id']
def img(i,alt):
    k=achar(i.get('src'),i.get('srcset'))
    if not k: faltou.add((i.get('src') or '')[:90]); return ''
    m=subir(k,altde(k) or alt); return f'<img src="/midia/{m["id"]}" alt="{(i.get("alt") or altde(k) or alt)}" width="{m["largura"]}" height="{m["altura"]}">'
SO={'p','h2','h3','h4','ul','ol','li','strong','b','em','i','a','br','hr','code','blockquote','mark','table','thead','tbody','tr','td','th'}
from html import escape
def lim(n,tit):
    from bs4 import NavigableString,Comment
    if isinstance(n,Comment): return ''
    if isinstance(n,NavigableString): return escape(re.sub(r'\s+',' ',str(n)),quote=False)
    c=n.get('class') or []; dentro=lambda: ''.join(lim(x,tit) for x in n.children)
    if n.name in('script','style','svg','button','form','input'): return ''
    if n.name=='figure' or 'kg-gallery-container' in c:
        fs=[x for x in (img(i,tit) for i in n.select('img')) if x]; fc=n.find('figcaption'); leg=t(fc)
        if not fs: return ''
        w=' larga' if 'kg-width-wide' in c or 'kg-width-full' in c else ''
        return f'<figure class="{"galeria" if len(fs)>1 else "foto"}{w}">'+''.join(fs)+(f'<figcaption>{escape(leg)}</figcaption>' if leg else '')+'</figure>'
    if n.name=='img': 
        x=img(n,tit); return f'<figure class="foto">{x}</figure>' if x else ''
    if n.name in('h1','h5','h6'): return f'<h3>{dentro().strip()}</h3>'
    if n.name=='a':
        h=n.get('href','')
        m=re.search(r'/src/(?:pages|tag|author)/([^/]+)',h)
        if m: h=('/tag/' if '/tag/' in h else '/autor/' if '/author/' in h else '/')+m[1]
        elif 'src/authors' in h: h='/autores'
        elif 'index.html' in h: h='/'
        return f'<a href="{escape(h)}">{dentro().strip()}</a>'
    if n.name in SO:
        d=dentro(); 
        if n.name in('br','hr'): return f'<{n.name}>'
        if not d.strip(): return ''
        if n.name=='blockquote':
            if '<p' not in d: d=f'<p>{d.strip()}</p>'
            return ('<blockquote class="realce">' if 'kg-blockquote-alt' in c else '<blockquote>')+d+'</blockquote>'
        if n.name=='li' and '<p' not in d: d=f'<p>{d.strip()}</p>'
        nm={'b':'strong','i':'em'}.get(n.name,n.name); return f'<{nm}>{d.strip() if nm in("p","h2","h3","h4","li") else d}</{nm}>'
    return dentro()
MES={m:i+1 for i,m in enumerate('January February March April May June July August September October November December'.split())}
desc=['a-historia-da-reconstrucao','experiencia-gastronomica-no-pedacinho-do-ceu','ingredientes-frescos-e-de-alta-qualidade']; n=0
for f in sorted(glob.glob(R+'src/pages/*/index.html')):
    s=B(open(f).read(),'html.parser');slug=f.split('/')[-2];h=s.select_one('.post-header');tit=t(s.select_one('.post-title')).rstrip('.')
    m=re.search(r'([A-Z][a-z]+) (\d+), (\d{4})',t(h.select_one('.global-meta-content'))); quando=f'{m[3]}-{MES[m[1]]:02d}-{int(m[2]):02d}T12:00:00-03:00'
    caps=[i for i in h.select('img') if 'estevam.png' not in (i.get('src') or '')]
    pic=caps[0].find_parent('picture') if caps else None; src=(pic.find('source').get('srcset') if pic and pic.find('source') else '')
    pub=[x for x in re.split(r'[\s,]+',(src or '')+' '+(caps[0].get('srcset') or '')+' '+(caps[0].get('src') or '')) if 'public/img' in x]
    k=achar(*pub,src,caps[0].get('srcset'),caps[0].get('src')) if caps else None
    cap=subir(k,altde(k) or tit) if k else None
    if not k: print('SEM CAPA',slug)
    c=lim(s.select_one('.post-content'),tit); c=re.sub(r'\s+',' ',c); c=re.sub(r'> <','><',c).strip(); c=re.sub(r'(?:<br>)+$','',c)
    # texto solto (posts com o conteúdo direto em div) vira parágrafo
    leg=h.select_one('figcaption'); pal=len(B(c,'html.parser').get_text(' ').split())
    bd('POST','blog_posts',{'titulo':tit,'slug':slug,'resumo':t(s.select_one('.post-excerpt')),'conteudo':c,'capa':cap and cap['id'],'capa_alt':tit,'capa_legenda':t(leg),'autor':au['id'],'tags':[tags[t(a)] for a in h.select('.global-tags a') if t(a) in tags],'estado':'publicado','publicado_em':quando,'destaque':slug in desc,'minutos':max(1,round(pal/200)),'seo_descricao':''},'return=minimal'); n+=1
    solto=re.sub(r'<(p|h\d|ul|ol|figure|blockquote|table)\b.*?</\1>|<hr>|<br>','',c).strip()
    if solto: print('SOLTO',slug,solto[:120])
# as outras fotos do restaurante entram na biblioteca
for k in sorted(glob.glob(R+'public/img/**/*',recursive=True)):
    k=k[len(R):]
    if os.path.isfile(R+k) and re.search(r'\.(jpe?g|png|webp|avif)$',k,re.I):
        try: subir(k,altde(k))
        except Exception as e: print('imagem',k,e)
g=B(open(R+'src/style-guide/index.html').read(),'html.parser')
json.dump({'autor':au['id'],'tags':tags,'midia':{k:v['id'] for k,v in midia.items()}},open('mapa.json','w'),indent=1)
print('posts',n,'imagens',len(midia),'faltaram',faltou)
