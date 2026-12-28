#!/usr/bin/env python3
"""Rebuild embedded index.html from the complete v5.0 sources/assets."""
from pathlib import Path
import base64, json
p=Path(__file__).resolve().parent
art={}
for f in sorted(p.glob("art-*")):
    if f.suffix not in (".jpg", ".gif"): continue
    mime="image/gif" if f.suffix==".gif" else "image/jpeg"
    art[f.stem.removeprefix("art-")]="data:"+mime+";base64,"+base64.b64encode(f.read_bytes()).decode()
for f in sorted((p/"fullframes").glob("staff-*.jpg")):
    _,i,j=f.stem.split("-")
    art["frame-"+i+"-"+str(int(j))]="data:image/jpeg;base64,"+base64.b64encode(f.read_bytes()).decode()
assert len(art)==96, ("Missing assets", len(art))
modules=["catalog.js","questions.js","events.js","layout.js","exam-pro.js","campaign.js","engine.js","scene.js","fallback.js","cinema.js","avatar-motion.js","ledger.js","choices.js","app.js"]
js="const ART="+json.dumps(art,ensure_ascii=False,separators=(",",":"))+";\n"+"\n".join((p/f).read_text(encoding="utf-8") for f in modules)
assert "</script>" not in js.lower()
head='<!doctype html><html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#131e2b"><title>BOOKKEEPING JAM · CITY EMPIRE 5.0</title>'
body="<style>"+(p/"style.css").read_text(encoding="utf-8")+'</style></head><body><div id="app"></div><noscript>このゲームではJavaScriptを有効にしてください。</noscript><script>'+js+"</script></body></html>"
(p/"index.html").write_text(head+'<link rel="manifest" href="./manifest.json"><link rel="apple-touch-icon" href="./icon-192.png">'+body,encoding="utf-8")
print("Rebuilt index.html")
