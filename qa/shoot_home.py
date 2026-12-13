"""Screenshot the home page at scroll checkpoints. usage: python3 qa/shoot_home.py <w> <h> <outdir>"""
import sys, json
from playwright.sync_api import sync_playwright

W, H, OUT = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
BASE = "http://localhost:4173"
import os; os.makedirs(OUT, exist_ok=True)
errors = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    pg.on("console", lambda m: m.type == "error" and errors.append(m.text))
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(BASE + "/", wait_until="networkidle")
    pg.wait_for_timeout(1200)
    total = pg.evaluate("document.documentElement.scrollHeight")
    def go(y, name, wait=900):
        pg.evaluate(f"window.__lenis ? window.__lenis.scrollTo({y}, {{immediate:true, force:true}}) : window.scrollTo(0,{y})")
        pg.wait_for_timeout(wait)
        pg.screenshot(path=f"{OUT}/{name}.jpg", type="jpeg", quality=70)
    go(0, "00-hero-stage1")
    go(int(H*0.9), "01-hero-stage2")
    go(int(H*2.0), "02-hero-stage3")
    # sections by element position
    secs = pg.evaluate("""() => [...document.querySelectorAll('main > section, main > div.pin-spacer > section, main section')].map(s => ({y: s.getBoundingClientRect().top + window.scrollY, h: s.offsetHeight, cls: s.className.slice(0,40)}))""")
    seen = set()
    i = 3
    for s in secs:
        y = int(s["y"])
        if y in seen or y < H * 2.5: continue
        seen.add(y)
        go(y, f"{i:02d}-sec", 1100); i += 1
        if s["h"] > H * 1.5:
            go(y + int(s["h"] * 0.5), f"{i:02d}-sec-mid", 1100); i += 1
            go(y + int(s["h"] * 0.8), f"{i:02d}-sec-late", 1100); i += 1
    go(total - H, f"{i:02d}-bottom")
    print(json.dumps({"total": total, "sections": len(secs), "errors": errors}))
    b.close()
