"""Exercise interactive states and screenshot them. usage: python3 qa/interactions.py <outdir>"""
import sys, os, json
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
BASE = "http://localhost:4173"
res = {"errors": [], "checks": {}}
def sc(pg, name): pg.screenshot(path=f"{OUT}/{name}.jpg", type="jpeg", quality=65)
def go(pg, y): pg.evaluate(f"window.__lenis.scrollTo({y},{{immediate:true,force:true}})"); pg.wait_for_timeout(900)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1440, "height": 900})
    pg.on("console", lambda m: m.type == "error" and res["errors"].append(m.text))
    pg.on("pageerror", lambda e: res["errors"].append(str(e)))
    pg.goto(BASE + "/", wait_until="networkidle"); pg.wait_for_timeout(1000)
    # header transparent at top
    res["checks"]["header_top_bg"] = pg.evaluate("getComputedStyle(document.querySelector('header')).backgroundColor")
    res["checks"]["rail_hidden_top"] = pg.evaluate("getComputedStyle(document.querySelector('aside[aria-label=\"Quick contact\"]')).opacity")
    for label in ["Corporate", "Projects", "Upcoming Projects", "Media"]:
        pg.hover(f"header nav >> text={label}"); pg.wait_for_timeout(350)
        items = pg.evaluate(f"""() => {{ const li=[...document.querySelectorAll('header nav > ul > li')].find(l=>l.querySelector('a').innerText.trim()==={json.dumps(label)}); return [...li.querySelectorAll('ul a')].map(a=>a.innerText) }}""")
        color = pg.evaluate(f"""() => {{ const li=[...document.querySelectorAll('header nav > ul > li')].find(l=>l.querySelector('a').innerText.trim()==={json.dumps(label)}); return getComputedStyle(li.querySelector('a')).color }}""")
        res["checks"][f"dropdown_{label}"] = {"items": items, "labelColor": color}
        sc(pg, f"dd_{label.replace(' ','_')}")
    pg.mouse.move(700, 600); pg.wait_for_timeout(300)
    # hero stages + value story stages
    go(pg, 2600)
    res["checks"]["header_solid_bg"] = pg.evaluate("getComputedStyle(document.querySelector('header')).backgroundColor")
    res["checks"]["rail_visible"] = pg.evaluate("getComputedStyle(document.querySelector('aside[aria-label=\"Quick contact\"]')).opacity")
    vs = pg.evaluate("(() => { const s=[...document.querySelectorAll('section')].find(x=>x.getAttribute('aria-label')==='Our approach'); const sp=s.parentElement; return {top: sp.getBoundingClientRect().top+scrollY, h: sp.offsetHeight} })()")
    for i, f in enumerate([0.05, 0.3, 0.55, 0.8]):
        go(pg, int(vs["top"] + (vs["h"] - 900) * f)); sc(pg, f"vs_{i}")
    # residences tabs
    rt = pg.evaluate("document.querySelector('[role=tablist][aria-label=\"Choose a residence\"]').getBoundingClientRect().top + scrollY")
    go(pg, int(rt - 700))
    for i in range(4):
        pg.click(f"[role=tablist][aria-label='Choose a residence'] [role=tab] >> nth={i}"); pg.wait_for_timeout(800)
        res["checks"][f"tab_{i}"] = pg.evaluate("document.querySelector('[data-r-txt] h3').innerText")
        if i in (1, 3): sc(pg, f"tab_{i}")
    pg.click("button[aria-label='Next residence']"); pg.wait_for_timeout(700)
    res["checks"]["arrow_next_from_last"] = pg.evaluate("document.querySelector('[data-r-txt] h3').innerText")
    # connectivity hover
    ct = pg.evaluate("[...document.querySelectorAll('li')].find(l=>l.innerText.includes('Guarded Gates')).getBoundingClientRect().top + scrollY")
    go(pg, int(ct - 600)); pg.hover("li:has-text('Guarded Gates')"); pg.wait_for_timeout(400); sc(pg, "connectivity_hover")
    # inline form validation + success
    fy = pg.evaluate("document.getElementById('get-in-touch').getBoundingClientRect().top + scrollY")
    go(pg, int(fy + 150))
    pg.click("#get-in-touch button[type=submit]"); pg.wait_for_timeout(400); sc(pg, "form_errors")
    res["checks"]["form_error_count"] = pg.evaluate("document.querySelectorAll('#get-in-touch .err-msg').length")
    pg.fill("#git-name", "Test User"); pg.fill("#git-phone", "+91 98765 43210"); pg.fill("#git-email", "test@example.com")
    pg.select_option("#git-role", index=1); pg.select_option("#git-int", index=2); pg.click("label[for=git-consent]")
    pg.click("#get-in-touch button[type=submit]"); pg.wait_for_timeout(1200); sc(pg, "form_success")
    res["checks"]["form_success"] = pg.evaluate("!!document.querySelector('#get-in-touch [role=status]')")
    # modals
    pg.click("header >> text=Enquire Now"); pg.wait_for_timeout(600); sc(pg, "modal_enquire")
    res["checks"]["enquire_open"] = pg.evaluate("!!document.querySelector('[role=dialog]')")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(500)
    res["checks"]["enquire_closed_esc"] = pg.evaluate("!document.querySelector('[role=dialog]')")
    pg.click("aside[aria-label='Quick contact'] button"); pg.wait_for_timeout(600)
    pg.click("[role=dialog] button[type=submit]"); pg.wait_for_timeout(300); sc(pg, "modal_callback_errors")
    res["checks"]["callback_open"] = pg.evaluate("document.querySelector('[role=dialog] h2').innerText")
    pg.keyboard.press("Escape")
    # network: verify no non-local requests on submit
    reqs = []
    pg.on("request", lambda r: reqs.append(r.url))
    pg.goto(BASE + "/contact", wait_until="networkidle")
    reqs.clear()
    pg.fill("#ct-name", "A B"); pg.fill("#ct-phone", "9876543210"); pg.fill("#ct-email", "a@b.co"); pg.fill("#ct-msg", "hello there")
    pg.click("label[for=ct-consent]"); pg.click("main button[type=submit]"); pg.wait_for_timeout(1200)
    res["checks"]["requests_on_submit"] = [u for u in reqs if not u.startswith(BASE)]
    res["checks"]["contact_success"] = pg.evaluate("!!document.querySelector('[role=status]')")
    # mobile menu
    m = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    m.goto(BASE + "/", wait_until="networkidle"); m.wait_for_timeout(800)
    m.click("button[aria-controls=mobile-menu]"); m.wait_for_timeout(500)
    m.click("#mobile-menu >> text=Projects"); m.wait_for_timeout(500)
    m.screenshot(path=f"{OUT}/mobile_menu.jpg", type="jpeg", quality=65)
    res["checks"]["mobile_menu_links"] = m.evaluate("[...document.querySelectorAll('#mobile-menu a')].length")
    m.click("#mobile-menu >> text=V7 at Oakmont Gardens"); m.wait_for_timeout(900)
    res["checks"]["mobile_nav_to"] = m.evaluate("location.pathname")
    m.screenshot(path=f"{OUT}/mobile_residence.jpg", type="jpeg", quality=65)
    m.goto(BASE + "/upcoming-projects/ridgewood", wait_until="networkidle"); m.wait_for_timeout(900)
    m.screenshot(path=f"{OUT}/mobile_ridgewood.jpg", type="jpeg", quality=65)
    b.close()
print(json.dumps(res, indent=1))
