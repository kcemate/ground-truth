import json
from playwright.sync_api import sync_playwright
BASE = "https://ground-truth-coach.pages.dev"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    pg = b.new_page(viewport={"width": 390, "height": 844})
    pg.on("console", lambda m: print("CONSOLE", m.type, m.text))
    pg.on("pageerror", lambda e: print("PAGEERROR", e))
    pg.on("response", lambda r: print("RESP", r.status, r.url) if "/api/" in r.url else None)
    pg.goto(BASE, wait_until="networkidle")
    pg.screenshot(path="shot-mobile-start.png", full_page=True)
    pg.fill("#problem", "Our Monday status meeting takes an hour and nobody uses half of it.")
    pg.click("text=Start coaching")
    pg.wait_for_timeout(15000)
    print(pg.inner_text("#messages"))
    print("chat hidden:", pg.get_attribute("#chat", "hidden"))
    pg.screenshot(path="shot-mobile-chat-dbg.png", full_page=True)
    b.close()
