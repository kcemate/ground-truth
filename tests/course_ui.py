import json
from playwright.sync_api import sync_playwright
BASE = "https://ground-truth-coach.pages.dev"
ai_calls = []
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    ctx = b.new_context(viewport={"width": 390, "height": 844})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("request", lambda r: ai_calls.append(r.url) if "/api/" in r.url and r.method == "POST" else None)
    pg.goto(BASE + "/", wait_until="networkidle")
    print("title:", pg.title())
    print("home visible:", pg.is_visible("#home"), "coach hidden:", not pg.is_visible("#coach-wrap"))
    print("map items:", pg.locator("#course-map li").count())
    pg.screenshot(path="shot-mobile-home.png", full_page=True)

    # Walk lessons 1..11 by marking done (practices skipped)
    pg.click("#continue-btn")
    pg.wait_for_timeout(300)
    for i in range(1, 12):
        assert pg.is_visible("#lesson"), "lesson %d not visible" % i
        kicker = pg.inner_text(".lesson-kicker")
        assert kicker.lower() == "lesson %d of 12" % i, kicker
        if i == 4:
            pg.screenshot(path="shot-mobile-lesson.png", full_page=True)
            print("lesson 4 title:", pg.inner_text("#lesson h1"))
            print("lesson 4 rule:", pg.inner_text("#lesson .rule-card .rule-text"))
        pg.click("#lesson-done")
        pg.wait_for_timeout(250)
    print("after lesson 11 hash:", pg.evaluate("location.hash"), "coach visible:", pg.is_visible("#coach-wrap"), "start visible:", pg.is_visible("#start"))
    pg.screenshot(path="shot-mobile-final-coach.png", full_page=False)

    pg.goto(BASE + "/#/rules", wait_until="networkidle")
    pg.wait_for_timeout(300)
    print("rule cards:", pg.locator("#rules-list .rule-card").count())
    pg.screenshot(path="shot-mobile-rules.png", full_page=True)

    pg.goto(BASE + "/#/", wait_until="networkidle")
    pg.wait_for_timeout(300)
    print("home count:", pg.inner_text("#course-count"), "| button:", pg.inner_text("#continue-btn"))
    pg.screenshot(path="shot-mobile-home.png", full_page=True)

    # reload keeps progress
    pg.reload(wait_until="networkidle")
    print("after reload:", pg.inner_text("#course-count"))
    stored = pg.evaluate("localStorage.getItem('groundtruth.course.v1')")
    print("stored:", stored[:200])

    # desktop home
    d = ctx.new_page()
    d.set_viewport_size({"width": 1280, "height": 900})
    d.goto(BASE + "/#/", wait_until="networkidle")
    d.screenshot(path="shot-desktop-home.png", full_page=True)
    b.close()
print("AI POST calls:", ai_calls)
print("page errors:", errors)
