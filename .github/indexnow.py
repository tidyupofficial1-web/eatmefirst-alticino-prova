"""Only notify public, canonical HTML pages after they are live. No visitor data."""
from pathlib import Path
from urllib.parse import urlsplit,unquote
from urllib.request import urlopen,Request
from urllib.error import HTTPError
import subprocess as sp, sys, json, time, re, concurrent.futures as cf
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
host='eatmefirst.alticino.it'
origin='https://'+host+'/'
key='82d4589f3b7916562e8a30b0fcdde3aa'
def git(*args):return sp.check_output(['git',*args])
def sitemap(rev):
    found={}
    for name in ['sitemap.xml','sitemap-app.xml','sitemap-video.xml']:
        for entry in ET.fromstring(git('show',rev+':'+name)):
            url=entry[0].text
            parts=urlsplit(url)
            if not url.startswith(origin) or parts.query or parts.fragment:continue
            f=unquote(parts.path[1:])+('index.html' if url.endswith('/') else '')
            if f.endswith('.html') and not set(f.split('/'))&{'..','.git','.github'}:found[f]=url
    return found
class Metadata(HTMLParser):
    def __init__(self):
        super().__init__();self.allow=True;self.canonical=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='meta' and a.get('name','').lower() in ('robots','bingbot','googlebot') and re.search(r'\b(noindex|none)\b',a.get('content',''),re.I):self.allow=False
        if tag=='link' and a.get('rel')=='canonical':self.canonical.append(a['href'])
def norm(b):return b.replace(b'\r\n',b'\n')
def prepare(before):
    old=sitemap(before);new=sitemap('HEAD')
    changed=set(git('diff','--name-only','-z',before,'HEAD').decode().split('\0'))
    urls={}
    for f,u in new.items():
        if f not in changed and old.get(f)==u:continue
        body=git('show','HEAD:'+f)
        meta=Metadata();meta.feed(body.decode('utf-8-sig'))
        if meta.allow and meta.canonical==[u]:urls[u]=norm(body)
        else:print('Skipped: noncanonical or excluded',f)
    for f,u in old.items():
        if f not in new and not Path(f).exists():urls[u]=None
    return urls
def live(pair):
    url,expected=pair
    try:
        with urlopen(url,timeout=12) as r:
            return r.status==200 and r.geturl()==url and norm(r.read())==expected
    except HTTPError as e:return expected is None and e.code in (404,410)
    except OSError:return False
def main():
    urls=prepare(sys.argv[1])
    print('IndexNow candidates',len(urls),list(urls)[:20])
    if not urls or '--send' not in sys.argv:return
    loc=origin+key+'.txt'
    todo={loc:git('show','HEAD:'+key+'.txt'),**urls}
    deadline=time.monotonic()+800
    while todo:
        with cf.ThreadPoolExecutor(5) as pool:
            todo={u:b for (u,b),ok in zip(todo.items(),pool.map(live,todo.items())) if not ok}
        if todo:
            print('Waiting for Pages:',len(todo))
            if time.monotonic()>deadline:raise SystemExit('Not published: '+str(list(todo)[:6]))
            time.sleep(20)
    payload=json.dumps(dict(host=host,key=key,keyLocation=loc,urlList=list(urls))).encode()
    request=Request('https://api.indexnow.org/indexnow',data=payload,headers={'Content-Type':'application/json; charset=utf-8'})
    with urlopen(request,timeout=40) as r:
        if r.status not in (200,202):raise SystemExit(r.status)
        print('IndexNow HTTP',r.status,'URLs',len(urls))
if __name__=='__main__':main()
