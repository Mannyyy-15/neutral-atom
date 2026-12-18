import urllib.request, urllib.parse, re, concurrent.futures, json
BASE='https://mannyyy-15.github.io/'
pages=['index.html','about.html','solutions.html','smart-weighbridge.html','smart-loading.html','bulker.html','yard.html','smart-gate.html','order-management.html','in-plant-logistics.html','product.html','contact.html','request-quote.html','news.html']
def get(u):
    req=urllib.request.Request(u, headers={'User-Agent':'audit'})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.read().decode('utf-8','ignore')
    except Exception as e:
        return None, str(e)
def check_url(u):
    req=urllib.request.Request(u, headers={'User-Agent':'audit'}, method='GET')
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return u, r.status, len(r.read(1024))
    except urllib.error.HTTPError as e:
        return u, e.code, 0
    except Exception as e:
        return u, 'ERR', str(e)
all_links=set(); results={}
for p in pages:
    st, html = get(BASE+p)
    results[p]={'status':st}
    if st != 200:
        results[p]['error']=html; continue
    links=re.findall(r'(?:href|src)="([^"]+)"', html)
    for l in links:
        if l.startswith('data:') or l.startswith('#') or l.startswith('mailto:') or l.startswith('tel:') or l.startswith('javascript:'):
            continue
        full=urllib.parse.urljoin(BASE+p, l)
        if full.startswith(BASE):
            all_links.add(full.split('#')[0])
    # forbidden strings
    low=html.lower()
    bad=[]
    for s in ['terminal industries','rejouice','yos-vs','copyright neutral atom']:
        if s in low: bad.append(s)
    results[p]['bad']=bad
print('PAGE RESULTS')
for p,r in results.items(): print(p, r)
print('\nCHECKING',len(all_links),'UNIQUE INTERNAL URLS')
bad=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
    for u,st,extra in ex.map(check_url, sorted(all_links)):
        if st!=200:
            bad.append((u,st,extra))
print('BROKEN',len(bad))
for b in bad: print(b)
open('audit_crawl.json','w').write(json.dumps({'pages':results,'broken':bad},indent=2))
