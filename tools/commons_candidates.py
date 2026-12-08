import json, os, re, urllib.request, urllib.parse, time
API="https://commons.wikimedia.org/w/api.php"
UA={"User-Agent":"StubbleSolutionsSiteBot/1.0 (GDi; image selection)"}
def get(params):
    params.update(format="json")
    req=urllib.request.Request(API+"?"+urllib.parse.urlencode(params),headers=UA)
    return json.load(urllib.request.urlopen(req,timeout=60))
cats=["Straw bales in India","Rice straw","Straw bales","Crop residue burning in India","Agriculture in Punjab, India","Biochar","Biogas plants in India","Biogas plants in Germany","Biomass pellets","Balers","Brick kilns in India","Brick kilns in Punjab","Combine harvesters in India","Coal-fired power stations in India","Happy Seeder"]
searches=["paddy straw bales","rice straw bales India","stubble Punjab","biogas plant India","biochar kiln","straw baler India","rice harvest Punjab","biomass power plant straw","straw pellets"]
out={}
def add(pages,tag):
    for p in (pages or {}).values():
        ii=(p.get("imageinfo") or [{}])[0]
        if not ii.get("thumburl"): continue
        if not re.search(r'\.(jpe?g|png)$',p["title"],re.I): continue
        md=ii.get("extmetadata",{})
        out[p["title"]]={"tag":tag,"thumb":ii["thumburl"],"w":ii.get("width"),"h":ii.get("height"),
          "license":md.get("LicenseShortName",{}).get("value"),"artist":re.sub("<[^>]+>","",md.get("Artist",{}).get("value","")),
          "desc":re.sub("<[^>]+>","",md.get("ImageDescription",{}).get("value",""))[:200],"page":ii.get("descriptionurl")}
for c in cats:
    try:
        d=get({"action":"query","generator":"categorymembers","gcmtitle":"Category:"+c,"gcmtype":"file","gcmlimit":"30","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"})
        add(d.get("query",{}).get("pages"),"cat:"+c)
    except Exception as e: print("cat fail",c,e)
    time.sleep(0.5)
for s in searches:
    try:
        d=get({"action":"query","generator":"search","gsrsearch":s,"gsrnamespace":"6","gsrlimit":"25","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"480"})
        add(d.get("query",{}).get("pages"),"q:"+s)
    except Exception as e: print("search fail",s,e)
    time.sleep(0.5)
os.makedirs("cand",exist_ok=True)
keep={}
for i,(t,m) in enumerate(out.items()):
    fn="cand/%03d.jpg"%i
    try:
        req=urllib.request.Request(m["thumb"],headers=UA)
        open(fn,"wb").write(urllib.request.urlopen(req,timeout=60).read()); m["file"]=fn; keep[t]=m
    except Exception as e: print("dl fail",t,e)
    time.sleep(0.2)
json.dump(keep,open("cand/meta.json","w"),indent=1)
print(len(keep))
