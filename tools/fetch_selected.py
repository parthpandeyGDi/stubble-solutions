import json,urllib.request,urllib.parse,re,os,time
UA={"User-Agent":"StubbleSolutionsSiteBot/1.0 (GDi; image selection)"}
sel=json.load(open('tools/selected.json'))
os.makedirs('final',exist_ok=True)
for name,v in sel.items():
    w=min(1800,v['w'] or 1800)
    url=re.sub(r'/\d+px-',f'/{w}px-',v['thumb']) if '/thumb/' in v['thumb'] else v['thumb']
    try:
        data=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=90).read()
    except Exception as e:
        print('fail',name,url,e); url=v['thumb']; data=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=90).read()
    open(f'final/{name}.jpg','wb').write(data); print(name,len(data)); time.sleep(0.5)
# extra candidates for industrial pyrolysis
API="https://commons.wikimedia.org/w/api.php"
def get(p):
    p.update(format='json'); return json.load(urllib.request.urlopen(urllib.request.Request(API+'?'+urllib.parse.urlencode(p),headers=UA),timeout=60))
extra={}
for c in ["Pyrolysis","Pyrolysis plants","Biochar production","Charcoal production"]:
    try:
        d=get({"action":"query","generator":"categorymembers","gcmtitle":"Category:"+c,"gcmtype":"file","gcmlimit":"30","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"})
        for p in (d.get('query',{}).get('pages') or {}).values():
            ii=(p.get('imageinfo') or [{}])[0]
            if ii.get('thumburl') and re.search(r'\.(jpe?g|png)$',p['title'],re.I):
                md=ii.get('extmetadata',{})
                extra[p['title']]={'thumb':ii['thumburl'],'w':ii.get('width'),'license':md.get('LicenseShortName',{}).get('value'),'artist':re.sub('<[^>]+>','',md.get('Artist',{}).get('value','')),'page':ii.get('descriptionurl')}
    except Exception as e: print('cat fail',c,e)
for s in ["pyrolysis plant","biochar plant","biochar production facility","pyrolysis reactor industrial"]:
    try:
        d=get({"action":"query","generator":"search","gsrsearch":s,"gsrnamespace":"6","gsrlimit":"20","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"})
        for p in (d.get('query',{}).get('pages') or {}).values():
            ii=(p.get('imageinfo') or [{}])[0]
            if ii.get('thumburl') and re.search(r'\.(jpe?g|png)$',p['title'],re.I):
                md=ii.get('extmetadata',{})
                extra[p['title']]={'thumb':ii['thumburl'],'w':ii.get('width'),'license':md.get('LicenseShortName',{}).get('value'),'artist':re.sub('<[^>]+>','',md.get('Artist',{}).get('value','')),'page':ii.get('descriptionurl')}
    except Exception as e: print('search fail',s,e)
os.makedirs('cand2',exist_ok=True)
for i,(t,v) in enumerate(extra.items()):
    try:
        open(f'cand2/{i:03d}.jpg','wb').write(urllib.request.urlopen(urllib.request.Request(v['thumb'],headers=UA),timeout=60).read()); v['file']=f'cand2/{i:03d}.jpg'
    except Exception as e: print('dl',t,e)
json.dump(extra,open('cand2/meta.json','w'),indent=1)
