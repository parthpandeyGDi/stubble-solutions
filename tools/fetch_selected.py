import json,urllib.request,urllib.parse,re,os,time
UA={"User-Agent":"StubbleSolutionsSiteBot/1.0 (GDi; image selection)"}
API="https://commons.wikimedia.org/w/api.php"
def get(p):
    p.update(format='json'); return json.load(urllib.request.urlopen(urllib.request.Request(API+'?'+urllib.parse.urlencode(p),headers=UA),timeout=60))
extra={}
def add(d,tag):
    for p in (d.get('query',{}).get('pages') or {}).values():
        ii=(p.get('imageinfo') or [{}])[0]
        if ii.get('thumburl') and re.search(r'\.(jpe?g|png)$',p['title'],re.I):
            md=ii.get('extmetadata',{})
            extra[p['title']]={'tag':tag,'thumb':ii['thumburl'],'w':ii.get('width'),'license':md.get('LicenseShortName',{}).get('value'),'artist':re.sub('<[^>]+>','',md.get('Artist',{}).get('value',''))[:80],'page':ii.get('descriptionurl'),'desc':re.sub('<[^>]+>','',md.get('ImageDescription',{}).get('value',''))[:160]}
for c in ["Biogas plants in India","Biogas in India","Lehragaga","Verbio","Compressed biogas","Bio-CNG","Biogas digesters in India","Sangrur district"]:
    try: add(get({"action":"query","generator":"categorymembers","gcmtitle":"Category:"+c,"gcmtype":"file","gcmlimit":"40","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"}),'cat:'+c)
    except Exception as e: print('cat',c,e)
    time.sleep(2)
for s in ["Verbio India","Lehragaga","compressed biogas plant India","bio-CNG plant India","biogas plant Punjab","biogas plant India digester","CBG plant India","Verbio biogas"]:
    try: add(get({"action":"query","generator":"search","gsrsearch":s,"gsrnamespace":"6","gsrlimit":"20","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"}),'q:'+s)
    except Exception as e: print('q',s,e)
    time.sleep(2)
os.makedirs('cand3',exist_ok=True)
for i,(t,v) in enumerate(extra.items()):
    try: open(f'cand3/{i:03d}.jpg','wb').write(urllib.request.urlopen(urllib.request.Request(v['thumb'],headers=UA),timeout=60).read()); v['file']=f'cand3/{i:03d}.jpg'
    except Exception as e: print('dl',t,e)
    time.sleep(1.5)
json.dump(extra,open('cand3/meta.json','w'),indent=1)
