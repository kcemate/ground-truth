from playwright.sync_api import sync_playwright
BASE = "https://ground-truth-coach.pages.dev"
live_ai = []
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    ctx = b.new_context(viewport={"width": 390, "height": 844})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errors.append(str(e)))
    def stub(route, request):
        if request.method == "POST":
            live_ai.append(request.url)
            route.fulfill(status=200, content_type="application/json", body='{"reply":"Stub coach reply: how do you know that is true?","turn":1,"last":false}')
        else:
            route.continue_()
    pg.route("**/api/**", stub)
    pg.goto(BASE + "/#/lesson/3", wait_until="networkidle")
    pg.fill("#practice-answer", "I believe our customers hate long forms.")
    pg.click("#practice-send")
    pg.wait_for_selector(".practice-log .msg.coach", timeout=10000)
    print("practice log:", pg.inner_text("#practice-log").replace("\n", " | "))
    print("follow-up shown:", pg.is_visible("#practice-follow"))
    pg.screenshot(path="shot-mobile-practice.png", full_page=True)

    # final coach through the UI, stubbed
    pg.goto(BASE + "/#/solve", wait_until="networkidle")
    pg.evaluate("sessionStorage.clear()")
    pg.reload(wait_until="networkidle")
    pg.fill("#problem", "Our Monday status meeting takes an hour and nobody uses half of it.")
    pg.click("text=Start coaching")
    pg.wait_for_selector("#messages .msg.coach", timeout=10000)
    print("coach first reply:", pg.inner_text("#messages").replace("\n", " | "))
    b.close()
print("intercepted API posts (not sent live):", live_ai)
print("errors:", errors)
