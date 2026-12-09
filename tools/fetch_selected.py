import json,urllib.request,re,os,time
UA={"User-Agent":"StubbleSolutionsSiteBot/1.0 (GDi; image selection)"}
sel=json.load(open('tools/selected.json')); os.makedirs('final',exist_ok=True)
for name,v in sel.items():
    for w in (1920,1280,960):
        if v['w'] and w>v['w']: continue
        try:
            d=urllib.request.urlopen(urllib.request.Request(re.sub(r'/\d+px-',f'/{w}px-',v['thumb']),headers=UA),timeout=90).read(); open(f'final/{name}.jpg','wb').write(d); print(name,w); break
        except Exception as e: print('fail',w,e); time.sleep(3)
