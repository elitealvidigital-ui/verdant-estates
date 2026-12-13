"""Crawl every internal link, check render, broken images, console errors,
and screenshot each route. usage: python3 qa/crawl.py <w> <h> <outdir>"""
import sys, json, os
from playwright.sync_api import sync_playwright
W, H, OUT = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
os.makedirs(OUT, exist_ok=True)
BASE = "http://localhost:4173"
report = {"routes": {}, "errors": []}
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H})
    pg.on("console", lambda m: m.type == "error" and report["errors"].append(m.text))
    pg.on("pageerror", lambda e: report["errors"].append(str(e)))
    todo, seen = ["/"], set()
    while todo:
        path = todo.pop(0)
        if path in seen: continue
        seen.add(path)
        pg.goto(BASE + path, wait_until="networkidle")
        pg.wait_for_timeout(700)
        info = pg.evaluate("""() => {
          const links=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));
          const hashOnly=links.filter(h=>h==='#'||h==='').length;
          // scroll through to trigger lazy images
          return {title:document.title, notFound: !!document.body.innerText.includes('Lost your way?'),
            links:[...new Set(links.filter(h=>h.startsWith('/')))], hashOnly,
            h1:[...document.querySelectorAll('h1')].map(h=>h.innerText.replace(/\\n/g,' ')).slice(0,2)}
        }""")
        # load lazy images
        hgt = pg.evaluate("document.documentElement.scrollHeight")
        for y in range(0, hgt, 700):
            pg.evaluate(f"window.__lenis ? window.__lenis.scrollTo({y},{{immediate:true,force:true}}) : scrollTo(0,{y})")
            pg.wait_for_timeout(60)
        pg.wait_for_timeout(500)
        broken = pg.evaluate("[...document.images].filter(i=>i.complete && i.naturalWidth===0).map(i=>i.src)")
        pg.evaluate("window.__lenis ? window.__lenis.scrollTo(0,{immediate:true,force:true}) : scrollTo(0,0)")
        pg.wait_for_timeout(900)
        name = (path.strip('/').replace('/', '__') or 'home')
        pg.screenshot(path=f"{OUT}/{name}.jpg", type="jpeg", quality=65)
        info["broken"] = broken
        info.pop("links_full", None)
        report["routes"][path] = {k: info[k] for k in ("title", "notFound", "hashOnly", "h1", "broken")}
        for l in info["links"]:
            l = l.split('#')[0]
            if l and l not in seen and l not in todo: todo.append(l)
    b.close()
print(json.dumps(report, indent=1))
