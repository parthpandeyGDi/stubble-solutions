import json,urllib.request,urllib.parse,re,os,time
UA={"User-Agent":"StubbleSolutionsSiteBot/1.0 (GDi; image selection)"}
sel=json.load(open('tools/selected.json'))
os.makedirs('final',exist_ok=True)
for name,v in sel.items():
    data=None
    for w in (1920,1280,960):
        if v['w'] and w>v['w']: continue
        url=re.sub(r'/\d+px-',f'/{w}px-',v['thumb'])
        try:
            data=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=90).read(); print(name,w); break
        except Exception as e: print('fail',name,w,e); time.sleep(2)
    if data is None: continue
    open(f'final/{name}.jpg','wb').write(data); print(name,len(data)); time.sleep(0.5)
