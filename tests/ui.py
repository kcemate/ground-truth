import json
from playwright.sync_api import sync_playwright
BASE = "https://ground-truth-coach.pages.dev"
s = json.load(open("s1.json"))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    for name, vp in [("mobile", {"width": 390, "height": 844}), ("desktop", {"width": 1280, "height": 900})]:
        pg = b.new_page(viewport=vp)
        pg.on("pageerror", lambda e: print("PAGEERROR", e))
        pg.goto(BASE, wait_until="networkidle")
        pg.screenshot(path=f"shot-{name}-start.png", full_page=False)
        pg.fill("#problem", s["problem"])
        pg.click("text=Start coaching")
        pg.wait_for_selector(".msg.coach", timeout=60000)
        for a in s["answers"][:5]:
            pg.fill("#answer", a)
            pg.click("#send")
            pg.wait_for_timeout(300)
            pg.wait_for_function("!document.getElementById('send').disabled && !document.querySelector('.msg.typing')", timeout=60000)
        pg.screenshot(path=f"shot-{name}-chat.png", full_page=False)
        print(name, "chat:\n" + pg.inner_text("#messages"))
        pg.click("#finish")
        pg.wait_for_selector("#summary:not([hidden])", timeout=90000)
        pg.screenshot(path=f"shot-{name}-summary.png", full_page=False)
        print(name, "summary:\n" + pg.inner_text("#sheet"))
        pg.close()
    b.close()
