"""Measures image weight on the home page. usage: python3 qa/perf.py"""
import json
from playwright.sync_api import sync_playwright
BASE = "http://localhost:4173"
out = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp, mobile in [("desktop", {"width": 1440, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)]:
        ctx = b.new_context(viewport=vp, device_scale_factor=3 if mobile else 1, is_mobile=mobile)
        pg = ctx.new_page()
        sizes = {}
        def on(resp, sizes=sizes):
            if "/images/" in resp.url:
                try: sizes[resp.url.split("/images/")[1]] = len(resp.body())
                except Exception: pass
        pg.on("response", on)
        pg.goto(BASE + "/", wait_until="networkidle"); pg.wait_for_timeout(800)
        first = dict(sizes)
        h = pg.evaluate("document.documentElement.scrollHeight")
        for y in range(0, h, 600):
            pg.evaluate(f"window.__lenis.scrollTo({y},{{immediate:true,force:true}})"); pg.wait_for_timeout(80)
        pg.wait_for_timeout(1200)
        out[name] = {"first_view_files": len(first), "first_view_kb": round(sum(first.values()) / 1024),
                     "whole_page_files": len(sizes), "whole_page_kb": round(sum(sizes.values()) / 1024),
                     "largest": sorted(((round(v / 1024), k) for k, v in sizes.items()), reverse=True)[:4]}
        ctx.close()
    b.close()
print(json.dumps(out, indent=1))
