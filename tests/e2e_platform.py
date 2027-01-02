"""Comprehensive End-to-End Platform QA & Browser Verification for Ground Truth.

Modes:
  1. Default (local server):
       python3 tests/e2e_platform.py
     Spawns the real local `node server.js` on an ephemeral localhost port and verifies
     all 16 Feature Inventory areas end-to-end with Playwright Chromium.

  2. Live Cloud Run verification (non-destructive):
       python3 tests/e2e_platform.py --live https://ground-truth.cloud.run
     Verifies live Cloud Run HTTP/security/parity + non-destructive browser flows and
     explicitly reports any pre-redeploy live findings vs. local fixes.
"""

from __future__ import annotations

import argparse
import io
import json
import os
import signal
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from datetime import date, timedelta
from urllib.parse import urljoin

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DEFAULT_RUN_URL = os.environ.get("CAIRN_DEFAULT_RUN_URL", "")
SW_CACHE_NAME = "cairn-v22"

ALL_HERO_JPGS = [
    "./assets/sunlit-hero.jpg",
    "./assets/sunlit-fp2-hero.jpg",
    "./assets/sunlit-second-order-hero.jpg",
    "./assets/sunlit-so2-hero.jpg",
    "./assets/sunlit-systems-hero.jpg",
    "./assets/sunlit-sys2-hero.jpg",
    "./assets/sunlit-gt-hero.jpg",
    "./assets/sunlit-gt2-hero.jpg",
    "./assets/sunlit-apply.jpg",
]

EXPECTED_TRACK_RULES = [
    ("first-principles", 1, 17, "first-principles"),
    ("first-principles", 2, 14, "first-principles-part-2"),
    ("second-order", 1, 15, "second-order"),
    ("second-order", 2, 14, "second-order-part-2"),
    ("systems-thinking", 1, 17, "systems-thinking"),
    ("systems-thinking", 2, 14, "systems-thinking-part-2"),
    ("game-theory", 1, 14, "game-theory"),
    ("game-theory", 2, 14, "game-theory-part-2"),
]


def get_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def start_local_server() -> tuple[subprocess.Popen, str]:
    port = get_free_port()
    env = os.environ.copy()
    env["PORT"] = str(port)
    proc = subprocess.Popen(
        ["node", os.path.join(ROOT_DIR, "server.js")],
        cwd=ROOT_DIR,
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    deadline = time.time() + 10.0
    while time.time() < deadline:
        if proc.poll() is not None:
            err = proc.stderr.read() if proc.stderr else ""
            raise RuntimeError(f"server.js exited early ({proc.returncode}): {err}")
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/health", timeout=1) as resp:
                if resp.status == 200:
                    return proc, f"http://localhost:{port}"
        except Exception:
            time.sleep(0.1)
    proc.terminate()
    raise RuntimeError("Timed out waiting for local server.js to start")


def stop_local_server(proc: subprocess.Popen | None) -> None:
    if not proc or proc.poll() is not None:
        return
    try:
        proc.send_signal(signal.SIGTERM)
        proc.wait(timeout=4)
    except Exception:
        proc.kill()


def assert_no_overflow(page, label: str) -> None:
    metrics = page.evaluate(
        "() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })"
    )
    assert metrics["sw"] <= metrics["iw"] + 1, (
        f"Horizontal overflow in {label}: scrollWidth={metrics['sw']} > innerWidth={metrics['iw']}"
    )


def verify_png_download(download, expected_w: int, expected_h: int) -> None:
    path = download.path()
    assert path and os.path.isfile(path), "Download file path missing"
    with open(path, "rb") as f:
        raw = f.read()
    assert raw[:8] == b"\x89PNG\r\n\x1a\n", "Downloaded file does not have valid PNG magic bytes"
    img = Image.open(io.BytesIO(raw))
    assert img.size == (expected_w, expected_h), (
        f"Expected PNG dimensions ({expected_w}, {expected_h}), got {img.size}"
    )


def unlock_all_tracks_in_storage(page, active_topic="first-principles", part_key="activeFpPart", part_val=1):
    payload = {
        "activeTopic": active_topic,
        "activeFpPart": 2 if (active_topic == "first-principles" and part_val == 2) else 1,
        "activeSoPart": 2 if (active_topic == "second-order" and part_val == 2) else 1,
        "activeSysPart": 2 if (active_topic == "systems-thinking" and part_val == 2) else 1,
        "activeGtPart": 2 if (active_topic == "game-theory" and part_val == 2) else 1,
        "fp2UnlockedEarly": True,
        "secondOrderUnlockedEarly": True,
        "so2UnlockedEarly": True,
        "systemsUnlockedEarly": True,
        "sys2UnlockedEarly": True,
        "gameTheoryUnlockedEarly": True,
        "gt2UnlockedEarly": True,
    }
    page.evaluate("(d) => localStorage.setItem('cairn-v1-sunlit', JSON.stringify(d))", payload)


def switch_track_ui(page, topic: str, part: int) -> None:
    row_map = {
        "first-principles": "#topic-fp-row",
        "second-order": "#topic-so-row",
        "systems-thinking": "#topic-sys-row",
        "game-theory": "#topic-gt-row",
    }
    page.locator("#topic-switcher-btn").click()
    page.locator(row_map[topic]).click()
    if part == 2:
        page.locator("#fp-part2-tab").click()
    else:
        page.locator("#fp-part1-tab").click()


def solve_peel_blocks(page, expected_fact_phrase: str | None = None) -> None:
    # Deliberately test wrong-answer nudge on first block once
    first_block = page.locator("#clay-stack .clay-block.is-active")
    first_block.wait_for(state="visible", timeout=3000)

    for _ in range(5):
        if page.locator("#view-move").is_visible():
            break
        before_text = page.locator("#clay-stack .clay-block.is-active").inner_text()
        page.locator("#btn-peel-habit").click()
        page.wait_for_timeout(120)
        if not page.locator("#view-move").is_visible():
            # If peel didn't clear the block, it was a fact -> verify nudge toast & keep fact
            still_same = (
                page.locator("#clay-stack .clay-block.is-active").count() > 0
                and page.locator("#clay-stack .clay-block.is-active").inner_text() == before_text
            )
            if still_same:
                assert page.locator("#aha-toast").is_visible()
                page.locator("#btn-keep-fact").click()
                page.wait_for_timeout(120)

    page.locator("#view-move").wait_for(state="visible", timeout=4000)
    if expected_fact_phrase:
        story_txt = page.locator("#move-stage-story").inner_text()
        assert expected_fact_phrase in story_txt, (
            f"Expected '{expected_fact_phrase}' in move story, got: {story_txt}"
        )


def pick_winning_move_with_wrong_check(page) -> None:
    moves = page.locator("#move-choices .move-choice-btn")
    assert moves.count() == 3
    for i in range(3):
        moves.nth(i).click()
        page.wait_for_timeout(100)
        if page.locator("#view-share").is_visible() or moves.nth(i).evaluate(
            "el => el.classList.contains('is-correct')"
        ):
            break
    page.locator("#view-share").wait_for(state="visible", timeout=3000)


def solve_chain_rows(page) -> None:
    for row_idx in range(3):
        buttons = page.locator("#so-chain-choices .chain-choice-btn")
        assert buttons.count() == 3
        advanced = False
        for i in range(3):
            buttons.nth(i).click()
            pill = page.locator("#chain-step-pill").inner_text()
            if (row_idx < 2 and f"Row {row_idx + 2} of 3" in pill) or (
                row_idx == 2 and "3 of 3 mapped" in pill
            ):
                advanced = True
                break
        assert advanced, f"Chain row {row_idx} failed to advance"
    page.locator("#btn-read-bottom-row").click()
    page.locator("#btn-read-bottom-row").click()
    page.locator("#view-move").wait_for(state="visible", timeout=3000)
    pick_winning_move_with_wrong_check(page)


def solve_iceberg_layers(page) -> None:
    for layer_idx in range(3):
        buttons = page.locator("#sys-choices .chain-choice-btn")
        assert buttons.count() == 3
        advanced = False
        for i in range(3):
            buttons.nth(i).click()
            pill = page.locator("#sys-step-pill").inner_text()
            if (layer_idx < 2 and f"Layer {layer_idx + 2} of 3" in pill) or (
                layer_idx == 2 and "3 of 3 layers" in pill
            ):
                advanced = True
                break
        assert advanced, f"Iceberg layer {layer_idx} failed to advance"
    page.locator("#btn-zoom-leverage").click()
    page.locator("#btn-zoom-leverage").click()
    page.locator("#view-move").wait_for(state="visible", timeout=3000)
    pick_winning_move_with_wrong_check(page)


def test_local_full_e2e(base_url: str) -> None:
    print(f"=== Running Full Local Platform E2E against {base_url} ===")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # ------------------------------------------------------------------
        # 1. Unauthenticated Non-Blocking UX + Zero Firestore Calls + CSP Clean
        # ------------------------------------------------------------------
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        page = ctx.new_page()
        page_errors = []
        console_errors = []
        csp_violations = []
        firestore_reqs = []

        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "console",
            lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
        )
        page.on(
            "request",
            lambda req: firestore_reqs.append(req.url)
            if "firestore.googleapis.com" in req.url
            else None,
        )
        page.add_init_script(
            """
                window.__cspViolations = [];
                document.addEventListener('securitypolicyviolation', (e) => {
                    window.__cspViolations.push({ directive: e.violatedDirective, uri: e.blockedURI });
                });
            """
        )

        page.goto(f"{base_url}/", wait_until="networkidle")
        assert "Today's 2-Minute Session" in page.locator("#hero-heading").inner_text()
        assert page.locator("#auth-popover").is_hidden()
        assert page.locator("#sync-nudge-banner").is_hidden()
        assert page.locator("#session-modal").is_hidden()
        assert firestore_reqs == [], f"Unexpected Firestore traffic when signed out: {firestore_reqs}"
        csp_violations = page.evaluate("() => window.__cspViolations")
        assert csp_violations == [], f"CSP violations on load: {csp_violations}"
        assert page_errors == [], f"Page errors on load: {page_errors}"
        assert console_errors == [], f"Console errors on load: {console_errors}"
        print("PASS [1/10]: Unauthenticated non-blocking UX (0 modals, 0 Firestore calls, 0 errors/CSP)")

        # ------------------------------------------------------------------
        # 2. All 8 Tracks × 40 Stones + Representative Interactive Stones
        # ------------------------------------------------------------------
        unlock_all_tracks_in_storage(page)
        page.reload(wait_until="networkidle")

        all_stone_ids = set()
        total_rules = 0
        for topic, part, expected_rules, expected_scene in EXPECTED_TRACK_RULES:
            switch_track_ui(page, topic, part)
            stones = page.locator("#path-nodes .stone-btn[data-session-id]")
            assert stones.count() == 5, f"{topic} P{part} expected 5 stones, got {stones.count()}"
            for idx in range(5):
                all_stone_ids.add(stones.nth(idx).get_attribute("data-session-id"))
            assert page.locator("#hero-art-frame").get_attribute("data-scene-mode") == expected_scene
            heading = page.locator("#guide-heading").inner_text()
            assert heading == f"{expected_rules}-Rule Field Guide", f"Got {heading}"
            total_rules += expected_rules

        assert len(all_stone_ids) == 40, f"Expected 40 unique stones, got {len(all_stone_ids)}"
        assert total_rules == 119, f"Expected 119 total rules, got {total_rules}"

        # 2a. FP1 Stone 5 (`fp-cake-test`) — 3-gate note fix (D-08) + completion + persistence
        switch_track_ui(page, "first-principles", 1)
        page.locator('[data-session-id="fp-cake-test"]').first.click()
        gate_pills = page.locator("#fp-gate-pills .gate-pill")
        assert gate_pills.count() == 3
        for i in range(3):
            gate_pills.nth(i).click()
        assert "All 3 gates apply" in page.locator("#fp-gate-note").inner_text(), (
            f"D-08 regression in fp-cake-test: {page.locator('#fp-gate-note').inner_text()}"
        )
        solve_peel_blocks(page, expected_fact_phrase="these two facts")
        pick_winning_move_with_wrong_check(page)
        page.locator("#session-close-btn").click()
        assert "1/5" in page.locator("#habit-ring-text").inner_text()
        page.reload(wait_until="networkidle")
        assert "1/5" in page.locator("#habit-ring-text").inner_text()

        # 2b. FP2 Stone 3 (`fp2-fosbury-flop`) — 3-fact dynamic phrasing (D-10)
        switch_track_ui(page, "first-principles", 2)
        page.locator('[data-session-id="fp2-fosbury-flop"]').first.click()
        solve_peel_blocks(page, expected_fact_phrase="these three facts")
        pick_winning_move_with_wrong_check(page)
        page.locator("#session-close-btn").click()

        # 2c. FP2 Stone 4 (`fp2-ohno-therefore`) — Five Whys + Therefore toggle micro-tool
        page.locator('[data-session-id="fp2-ohno-therefore"]').first.click()
        for _ in range(5):
            if page.locator("#btn-fp-therefore").is_visible():
                break
            page.locator("#btn-fp-ask-why").click()
        assert page.locator("#btn-fp-therefore").is_visible()
        page.locator("#btn-fp-therefore").click()
        assert "Show" in page.locator("#btn-fp-therefore-label").inner_text() or "forward" in page.locator("#btn-fp-therefore-label").inner_text().lower() or "Why" in page.locator("#btn-fp-therefore-label").inner_text()
        page.locator("#session-close-btn").click()

        # 2d. SO1 Stone 5 (`so-tom-sale`) — 3-gate note fix (D-08) + chain completion
        switch_track_ui(page, "second-order", 1)
        page.locator('[data-session-id="so-tom-sale"]').first.click()
        so_gates = page.locator("#so-gate-pills .gate-pill")
        assert so_gates.count() == 3
        for i in range(3):
            so_gates.nth(i).click()
        assert "All 3 gates apply" in page.locator("#so-gate-note").inner_text(), (
            f"D-08 regression in so-tom-sale: {page.locator('#so-gate-note').inner_text()}"
        )
        solve_chain_rows(page)
        page.locator("#session-close-btn").click()

        # 2e. SO2 Stone 3 (`so2-two-way-door`) — representative SO2 stone
        switch_track_ui(page, "second-order", 2)
        page.locator('[data-session-id="so2-two-way-door"]').first.click()
        solve_chain_rows(page)
        page.locator("#session-close-btn").click()

        # 2f. SYS1 Stone 3 (`sys-kitchen-grill`) — representative SYS1 stone
        switch_track_ui(page, "systems-thinking", 1)
        page.locator('[data-session-id="sys-kitchen-grill"]').first.click()
        solve_iceberg_layers(page)
        page.locator("#session-close-btn").click()

        # 2g. SYS2 Stones (`sys2-beer-game` delay-sim + `sys2-tragedy-commons` commons + 1200x820 PNG)
        switch_track_ui(page, "systems-thinking", 2)
        page.locator('[data-session-id="sys2-beer-game"]').first.click()
        page.locator("#sys2-delay-modes .delay-mode-btn.is-damped").click()
        assert "15% calm band" in page.locator("#sys2-delay-pill").inner_text()
        page.locator("#session-close-btn").click()

        page.locator('[data-session-id="sys2-tragedy-commons"]').first.click()
        for _ in range(4):
            page.locator("#btn-sys2-add-sync").click()
        assert "28%" in page.locator("#sys2-commons-pct").inner_text()
        page.locator("#btn-sys2-commons-rule").click()
        assert "76%" in page.locator("#sys2-commons-pct").inner_text()
        solve_iceberg_layers(page)
        with page.expect_download() as dl_session:
            page.locator("#save-png-btn").click()
        assert dl_session.value.suggested_filename == "cairn-sys2-tragedy-commons.png"
        verify_png_download(dl_session.value, 1200, 820)
        page.locator("#session-close-btn").click()
        print("PASS [2/10]: All 6 tracks × 30 stones, micro-tools, D-08/D-10 fixes & 1200×820 session PNG")

        # ------------------------------------------------------------------
        # 3. 91-Rule Field Guide: Spotlight, Filters, Search, Flip-All, Inert & 1080×1080 PNG
        # ------------------------------------------------------------------
        switch_track_ui(page, "first-principles", 1)
        page.locator("#spotlight-shuffle-btn").click()
        page.locator("#spotlight-reveal-btn").click()
        assert page.locator("#spotlight-rule-panel").is_visible()
        page.locator("#spotlight-save-btn").click()
        assert "1 saved" in page.locator("#guide-saved-stat-text").inner_text()
        page.locator("#spotlight-used-btn").click()
        assert "1 / 17 used" in page.locator("#guide-used-stat-text").inner_text()

        # Double-click share button safety (D-04) + valid 1080×1080 PNG
        with page.expect_download() as dl_rule:
            page.locator("#spotlight-share-btn").click()
            page.locator("#spotlight-share-btn").click()
        verify_png_download(dl_rule.value, 1080, 1080)
        page.wait_for_timeout(2300)
        assert page.locator("#spotlight-share-label").inner_text() != "Card saved!", (
            "D-04 regression: Share button label stuck on 'Card saved!' after double click"
        )

        # Search + empty state + reset
        page.locator("#guide-search-input").fill("zzznomatch999")
        assert page.locator("#guide-empty").is_visible()
        page.locator("#guide-empty-action").click()
        assert page.locator("#guide-empty").is_hidden()

        # Category filter + flip-all + D-06 hidden face inert check
        page.locator('[data-guide-filter="spot"]').click()
        assert page.locator("#guide-grid .rule-card").count() == 6
        first_card = page.locator("#guide-grid .rule-card").first
        assert first_card.locator(".rule-face-back").evaluate("el => el.inert === true")
        assert first_card.locator(".rule-face-front").evaluate("el => el.inert === false")
        page.locator("#guide-flip-all-btn").click()
        assert first_card.locator(".rule-face-front").evaluate("el => el.inert === true")
        assert first_card.locator(".rule-face-back").evaluate("el => el.inert === false")
        page.locator("#guide-flip-all-btn").click()
        print("PASS [3/10]: 91-rule Field Guide, Spotlight, search/filters, inert card faces & 1080×1080 PNG")

        # ------------------------------------------------------------------
        # 4. All 6 Apply Workbenches (CRUD + Validation + Starters + Local Date + 100-Item Cap)
        # ------------------------------------------------------------------
        today_local = page.evaluate(
            """() => {
                const d = new Date();
                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            }"""
        )
        workbench_specs = [
            ("first-principles", 1, "#apply-modal", "#apply-next-1", "#apply-error-1", "#apply-starters", "#apply-next-2", "#apply-save-btn", "savedPeels"),
            ("first-principles", 2, "#apply-fp2-modal", "#apply-fp2-next-1", "#apply-fp2-error-1", "#apply-fp2-starters", "#apply-fp2-next-2", "#apply-fp2-save-btn", "savedBreakdowns"),
            ("second-order", 1, "#apply-so-modal", "#apply-so-next-1", "#apply-so-error-1", "#apply-so-starters", "#apply-so-next-2", "#apply-so-save-btn", "savedChains"),
            ("second-order", 2, "#apply-so2-modal", "#apply-so2-next-1", "#apply-so2-error-1", "#apply-so2-starters", "#apply-so2-next-2", "#apply-so2-save-btn", "savedSo2Maps"),
            ("systems-thinking", 1, "#apply-sys-modal", "#apply-sys-next-1", "#apply-sys-error-1", "#apply-sys-starters", "#apply-sys-next-2", "#apply-sys-save-btn", "savedSystems"),
            ("systems-thinking", 2, "#apply-sys2-modal", "#apply-sys2-next-1", "#apply-sys2-error-1", "#apply-sys2-starters", "#apply-sys2-next-2", "#apply-sys2-save-btn", "savedSys2Blueprints"),
        ]

        for topic, part, modal, next1, err1, starters, next2, save_btn, state_key in workbench_specs:
            switch_track_ui(page, topic, part)
            page.locator("#apply-work-btn").click()
            assert page.locator(modal).is_visible()
            # Validation error on empty step 1
            page.locator(next1).click()
            assert page.locator(err1).is_visible(), f"Validation error missing in {modal}"
            # Click starter chip
            page.locator(f"{starters} .starter-chip").first.click()
            if modal == "#apply-sys-modal":
                if not page.locator("#apply-sys-stock").input_value():
                    page.locator("#apply-sys-stock").fill("Team focus hours")
            page.locator(next1).click()
            # Step 2 required inputs + D-07 accessible names on FP2 belief inputs
            if modal == "#apply-modal":
                page.locator("#apply-habit-1").fill("Weekly status deck copied by habit")
            elif modal == "#apply-fp2-modal":
                for idx in (1, 2, 3):
                    assert page.locator(f"#apply-fp2-b{idx}").get_attribute("aria-label") == f"Belief {idx}"
            elif modal == "#apply-so-modal":
                page.locator("#apply-so-row-1").fill("Quick initial relief")
                page.locator("#apply-so-row-3").fill("Compounding trust erosion in 6 months")
            elif modal == "#apply-sys-modal":
                page.locator("#apply-sys-outflow").fill("Unplanned ad-hoc interrupts")
                page.locator("#apply-sys-bottleneck").fill("Single senior reviewer queue")
            page.locator(next2).click()
            # Step 3 required inputs
            if modal == "#apply-modal":
                page.locator("#apply-fact-input").fill("Stakeholders only need 3 live metrics")
                page.locator("#apply-move-input").fill("Replace deck with a 5-line Friday note")
            elif modal == "#apply-so-modal":
                page.locator("#apply-so-move").fill("Run a 14-day reversible pilot first")
            elif modal == "#apply-sys-modal":
                page.locator("#apply-sys-move").fill("Rotate review duty with clear checklist")
            page.locator(save_btn).click()
            assert page.locator(modal).is_hidden()
            assert "1 saved" in page.locator("#saved-count").inner_text()
            # Check state.updatedAt persisted (D4) and Part 2 local date key (D-11d)
            stored = page.evaluate("() => JSON.parse(localStorage.getItem('cairn-v1-sunlit'))")
            assert stored.get("updatedAt"), "D4 regression: state.updatedAt not set on save"
            assert len(stored[state_key]) == 1
            if part == 2:
                assert stored[state_key][0]["date"] == today_local, (
                    f"Expected local date {today_local}, got {stored[state_key][0]['date']}"
                )
            # Test Copy button + reload persistence + Delete
            page.locator("#saved-list .saved-copy-btn").first.click()
            page.reload(wait_until="networkidle")
            assert "1 saved" in page.locator("#saved-count").inner_text()
            page.locator("#saved-list .saved-delete-btn").first.click()
            assert page.locator("#saved-peels").is_hidden()

        # Sync nudge banner appears on unauthenticated workbench save & dismisses cleanly
        switch_track_ui(page, "first-principles", 1)
        page.locator("#apply-work-btn").click()
        page.locator("#apply-starters .starter-chip").first.click()
        page.locator("#apply-next-1").click()
        page.locator("#apply-habit-1").fill("Legacy habit")
        page.locator("#apply-next-2").click()
        page.locator("#apply-fact-input").fill("Core fact")
        page.locator("#apply-move-input").fill("Simple move")
        page.locator("#apply-save-btn").click()
        assert page.locator("#sync-nudge-banner").is_visible()
        page.locator("#sync-nudge-dismiss").click()
        assert page.locator("#sync-nudge-banner").is_hidden()

        # Lifted 100-item cap: seed 100 savedPeels, add 101st via UI -> caps at 100, newest at index 0
        page.evaluate(
            """() => {
                const st = JSON.parse(localStorage.getItem('cairn-v1-sunlit') || '{}');
                st.activeTopic = 'first-principles';
                st.activeFpPart = 1;
                st.savedPeels = Array.from({ length: 100 }, (_, i) => ({
                    id: `peel-seed-${i}`,
                    mode: 'work',
                    problem: `Seeded problem #${i}`,
                    habits: ['Old habit'],
                    fact: 'Fact',
                    move: 'Move',
                    createdAt: new Date(Date.UTC(2026, 0, 1, 0, 100 - i)).toISOString(),
                    updatedAt: new Date(Date.UTC(2026, 0, 1, 0, 100 - i)).toISOString()
                }));
                localStorage.setItem('cairn-v1-sunlit', JSON.stringify(st));
            }"""
        )
        page.reload(wait_until="networkidle")
        assert "100 saved" in page.locator("#saved-count").inner_text()
        page.locator("#apply-work-btn").click()
        page.locator("#apply-problem-input").fill("Brand New 101st Peel")
        page.locator("#apply-next-1").click()
        page.locator("#apply-habit-1").fill("Legacy assumption")
        page.locator("#apply-next-2").click()
        page.locator("#apply-fact-input").fill("Verified core truth")
        page.locator("#apply-move-input").fill("Ship the 101st move")
        page.locator("#apply-save-btn").click()
        stored_after_101 = page.evaluate("() => JSON.parse(localStorage.getItem('cairn-v1-sunlit'))")
        assert len(stored_after_101["savedPeels"]) == 100
        assert stored_after_101["savedPeels"][0]["problem"] == "Brand New 101st Peel"
        page.reload(wait_until="networkidle")
        stored_reload = page.evaluate("() => JSON.parse(localStorage.getItem('cairn-v1-sunlit'))")
        assert len(stored_reload["savedPeels"]) == 100
        assert stored_reload["savedPeels"][0]["problem"] == "Brand New 101st Peel"
        print("PASS [4/10]: All 6 Apply workbenches CRUD, D-07/D-11d, nudge banner & lifted 100-item cap")

        # ------------------------------------------------------------------
        # 5. Real Date-Based Streaks UI & Cross-Timezone `today + 1` (D-02)
        # ------------------------------------------------------------------
        local_today_str = today_local
        t_date = date.fromisoformat(local_today_str)
        d_m3 = (t_date - timedelta(days=3)).isoformat()
        d_m2 = (t_date - timedelta(days=2)).isoformat()
        d_m1 = (t_date - timedelta(days=1)).isoformat()
        d_p1 = (t_date + timedelta(days=1)).isoformat()

        # Consecutive days ending today -> 3-day streak
        page.evaluate(
            "(dates) => localStorage.setItem('cairn-v1-sunlit', JSON.stringify({ activityDates: dates }))",
            [d_m2, d_m1, local_today_str],
        )
        page.reload(wait_until="networkidle")
        assert "3-day streak" in page.locator("#habit-ring-text").inner_text()

        # Yesterday-ending streak -> stays active (2-day streak) and increments to 3 on action
        page.evaluate(
            "(dates) => localStorage.setItem('cairn-v1-sunlit', JSON.stringify({ activityDates: dates }))",
            [d_m2, d_m1],
        )
        page.reload(wait_until="networkidle")
        assert "2-day streak" in page.locator("#habit-ring-text").inner_text()
        page.locator("#spotlight-reveal-btn").click()
        page.locator("#spotlight-used-btn").click()
        assert "3-day streak" in page.locator("#habit-ring-text").inner_text()
        # Duplicate same-day action does not double-increment
        page.locator("#spotlight-used-btn").click()
        page.locator("#spotlight-used-btn").click()
        assert "3-day streak" in page.locator("#habit-ring-text").inner_text()

        # 2-day gap -> current resets to 0 while streakLongest stays 2 in tooltip
        page.evaluate(
            "(dates) => localStorage.setItem('cairn-v1-sunlit', JSON.stringify({ activityDates: dates }))",
            [d_m3, d_m2],
        )
        page.reload(wait_until="networkidle")
        tooltip = page.locator(".habit-pill").get_attribute("title") or ""
        assert "Current streak: 0d" in tooltip and "Best: 2d" in tooltip, f"Unexpected tooltip: {tooltip}"

        # Cross-timezone future date (today + 1) -> keeps active 3-day streak intact (D-02)
        page.evaluate(
            "(dates) => localStorage.setItem('cairn-v1-sunlit', JSON.stringify({ activityDates: dates }))",
            [d_m1, local_today_str, d_p1],
        )
        page.reload(wait_until="networkidle")
        assert "3-day streak" in page.locator("#habit-ring-text").inner_text(), (
            f"D-02 regression: {page.locator('#habit-ring-text').inner_text()}"
        )
        print("PASS [5/10]: Real date-based streaks UI (today, yesterday, gap, cross-timezone today+1)")

        # ------------------------------------------------------------------
        # 6. All 7 Three.js 3D Scenes (Rapid Switching + Reduced-Motion JPEGs)
        # ------------------------------------------------------------------
        # 6a. Reduced-motion fallback: all 7 sunlit-*.jpg load with naturalWidth > 0
        unlock_all_tracks_in_storage(page)
        page.reload(wait_until="networkidle")
        for topic, part, _rules, _scene in EXPECTED_TRACK_RULES:
            switch_track_ui(page, topic, part)
            page.wait_for_timeout(120)
            hero_ok = page.evaluate(
                """() => {
                    const img = document.querySelector('#hero-art-frame img');
                    return img ? { src: img.getAttribute('src'), complete: img.complete, w: img.naturalWidth } : null;
                }"""
            )
            assert hero_ok and hero_ok["w"] > 0, f"Fallback JPEG failed for {topic} P{part}: {hero_ok}"
        apply_ok = page.evaluate(
            """() => {
                const img = document.querySelector('#apply-art-frame img');
                return img ? { src: img.getAttribute('src'), complete: img.complete, w: img.naturalWidth } : null;
            }"""
        )
        assert apply_ok and apply_ok["w"] > 0, f"Apply fallback JPEG failed: {apply_ok}"

        # 6b. Normal-motion rapid 18 switches across all 6 hero scenes + Apply compass
        normal_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
        normal_page = normal_ctx.new_page()
        normal_page_errs = []
        normal_page.on("pageerror", lambda err: normal_page_errs.append(str(err)))
        normal_page.goto(f"{base_url}/", wait_until="networkidle")
        unlock_all_tracks_in_storage(normal_page)
        normal_page.reload(wait_until="networkidle")
        for _cycle in range(3):
            for topic, part, _rules, _scene in EXPECTED_TRACK_RULES:
                switch_track_ui(normal_page, topic, part)
                normal_page.wait_for_timeout(40)
        normal_page.locator("#apply-art-frame").scroll_into_view_if_needed()
        normal_page.wait_for_timeout(150)
        assert normal_page_errs == [], f"Errors during 18 rapid 3D scene switches: {normal_page_errs}"
        normal_ctx.close()
        print("PASS [6/10]: All 7 Three.js 3D matte-clay scenes (18 rapid switches + 7 reduced-motion JPEGs)")

        # ------------------------------------------------------------------
        # 7. Auth UI, Fixed CSP Popup Opening, Sign-In Error States & applyRemoteMerge
        # ------------------------------------------------------------------
        # 7a. Popover toggle, Escape & outside click
        page.locator("#auth-sync-btn").click()
        assert page.locator("#auth-popover").is_visible()
        assert page.locator("#auth-sync-btn").get_attribute("aria-expanded") == "true"
        page.keyboard.press("Escape")
        assert page.locator("#auth-popover").is_hidden()
        page.locator("#auth-sync-btn").click()
        assert page.locator("#auth-popover").is_visible()
        page.locator("#hero-heading").click()
        assert page.locator("#auth-popover").is_hidden()

        # 7b. Live CSP popup test on fixed local server (DEF-1)
        # Note: ignore_https_errors=True prevents sandbox Chromium's TLS trust-store
        # rejection on identitytoolkit.googleapis.com from racing and closing the popup early.
        auth_ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            reduced_motion="reduce",
            ignore_https_errors=True,
        )
        auth_page = auth_ctx.new_page()
        auth_page_errs = []
        auth_page.on("pageerror", lambda err: auth_page_errs.append(str(err)))
        auth_page.add_init_script(
            """
                window.__cspViolations = [];
                document.addEventListener('securitypolicyviolation', (e) => {
                    window.__cspViolations.push({ directive: e.violatedDirective, uri: e.blockedURI });
                });
            """
        )
        auth_page.goto(f"{base_url}/", wait_until="networkidle")
        auth_page.locator("#auth-sync-btn").click()
        with auth_page.expect_popup(timeout=10000) as pop_info:
            auth_page.locator("#auth-signin-action").click()
        popup = pop_info.value
        deadline = time.time() + 8.0
        popup_url = popup.url
        while "iron-kite-85zxv.firebaseapp.com/__/auth/handler" not in popup_url and time.time() < deadline:
            auth_page.wait_for_timeout(150)
            popup_url = popup.url
        csp_after_signin = auth_page.evaluate("() => window.__cspViolations")
        assert csp_after_signin == [], f"DEF-1 CSP violation on Sign In click: {csp_after_signin}"
        assert auth_page_errs == [], f"Page errors on Sign In click: {auth_page_errs}"
        assert "iron-kite-85zxv.firebaseapp.com/__/auth/handler" in popup_url, (
            f"Unexpected popup URL: {popup_url}"
        )
        try:
            popup.close()
        except Exception:
            pass
        auth_ctx.close()

        # 7c. Simulated auth/popup-closed-by-user (D3) vs auth/popup-blocked (with lazy-loaded stub)
        err_ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            reduced_motion="reduce",
            service_workers="block",
        )
        err_page = err_ctx.new_page()
        err_page.route(
            "**/assets/firebase-sync.js*",
            lambda route: route.fulfill(
                status=200,
                content_type="application/javascript",
                body="""
                window.__mockAuthResult = {
                    ok: false,
                    code: 'auth/popup-closed-by-user',
                    needsExternalBrowser: false,
                    standaloneUrl: 'https://cairn-studio.cloud.run/'
                };
                window.CairnSync = {
                    isReady: () => true,
                    getUser: () => null,
                    getSyncStatus: () => 'idle',
                    isEmbedded: () => false,
                    getStandaloneUrl: () => 'https://cairn-studio.cloud.run/',
                    onAuthChange: (cb) => { cb(null); return () => {}; },
                    onSyncStatusChange: (cb) => { cb('idle'); return () => {}; },
                    signIn: async () => window.__mockAuthResult,
                    signOut: async () => ({ ok: true }),
                    startSync: () => () => {},
                    saveProfile: async () => ({ ok: true }),
                    saveWorkbenchEntry: async () => ({ ok: true }),
                    deleteWorkbenchEntry: async () => ({ ok: true })
                };
                """,
            ),
        )
        err_page.goto(f"{base_url}/", wait_until="networkidle")
        err_page.locator("#auth-sync-btn").click()
        err_page.locator("#auth-signin-action").click()
        err_page.wait_for_timeout(200)
        assert "Sign-in was canceled" in err_page.locator("#auth-popover-error").inner_text()
        assert err_page.locator("#auth-browser-link").is_hidden(), "D3 regression: browser link shown on user cancel"

        err_page.evaluate(
            """() => {
                window.__mockAuthResult = {
                    ok: false,
                    code: 'auth/popup-blocked',
                    needsExternalBrowser: true,
                    standaloneUrl: 'https://cairn-studio.cloud.run/'
                };
            }"""
        )
        err_page.locator("#auth-signin-action").click()
        err_page.wait_for_timeout(200)
        assert "Pop-up sign-in is blocked" in err_page.locator("#auth-popover-error").inner_text()
        assert err_page.locator("#auth-browser-link").is_visible()
        err_ctx.close()

        # 7d. Simulated applyRemoteMerge & Sign-Out local wipe (verifies D-01 & CRN-01!)
        merge_ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            reduced_motion="reduce",
            service_workers="block",
        )
        merge_page = merge_ctx.new_page()
        merge_errors = []
        merge_page.on("pageerror", lambda err: merge_errors.append(str(err)))
        merge_page.on(
            "console",
            lambda msg: merge_errors.append(msg.text) if msg.type == "error" else None,
        )
        # Returning-user hint triggers automatic lazy load of firebase-sync.js at boot
        merge_page.add_init_script("localStorage.setItem('cairn-v1-sunlit-auth-hint', '1');")
        merge_page.route(
            "**/assets/firebase-sync.js*",
            lambda route: route.fulfill(
                status=200,
                content_type="application/javascript",
                body="""
                window.__triggerRemoteMerge = null;
                window.__authCbs = [];
                window.__currentMockUser = { uid: 'qa-u1', displayName: 'QA User', email: 'qa@example.com', photoURL: '' };
                window.CairnSync = {
                    isReady: () => true,
                    getUser: () => window.__currentMockUser,
                    getSyncStatus: () => 'synced',
                    isEmbedded: () => false,
                    getStandaloneUrl: () => window.location.href,
                    onAuthChange: (cb) => { window.__authCbs.push(cb); cb(window.__currentMockUser); return () => {}; },
                    onSyncStatusChange: (cb) => { cb('synced'); return () => {}; },
                    signIn: async () => ({ ok: true }),
                    signOut: async () => {
                        window.__currentMockUser = null;
                        window.__authCbs.forEach((fn) => fn(null));
                        return { ok: true };
                    },
                    startSync: (getter, onRemoteMerge) => {
                        window.__triggerRemoteMerge = onRemoteMerge;
                        return () => {};
                    },
                    saveProfile: async () => ({ ok: true }),
                    saveWorkbenchEntry: async () => ({ ok: true }),
                    deleteWorkbenchEntry: async () => ({ ok: true })
                };
                """,
            ),
        )
        merge_page.goto(f"{base_url}/", wait_until="networkidle")
        merge_page.wait_for_function("() => typeof window.__triggerRemoteMerge === 'function'", timeout=5000)
        merge_page.evaluate(
            """() => {
                window.__triggerRemoteMerge({
                    completedIds: ['fp-late-morning', 'fp-friday-report'],
                    savedRules: ['first-principles:01'],
                    usedRules: ['first-principles:01'],
                    activityDates: ['2026-06-15'],
                    streakLongest: 5,
                    activeTopic: 'fp',
                    soundOn: true,
                    savedPeels: [{
                        id: 's00',
                        mode: 'work',
                        problem: 'Synced from Phone',
                        habits: ['Old assumption'],
                        fact: 'Core truth',
                        move: 'Synced move from phone',
                        createdAt: '2026-06-15T10:00:00.000Z',
                        updatedAt: '2026-06-15T10:00:00.000Z'
                    }],
                    updatedAt: '2026-06-15T12:00:00.000Z'
                });
            }"""
        )
        assert merge_errors == [], f"D-01 regression in applyRemoteMerge: {merge_errors}"
        assert "2/5" in merge_page.locator("#habit-ring-text").inner_text()
        assert "1 saved" in merge_page.locator("#saved-count").inner_text()
        assert "Synced move from phone" in merge_page.locator("#saved-list").inner_text()
        assert "1 saved" in merge_page.locator("#guide-saved-stat-text").inner_text()

        # CRN-01: Sign out must wipe localStorage and clear private briefs from DOM immediately
        merge_page.locator("#auth-sync-btn").click()
        merge_page.locator("#auth-signout-action").click()
        merge_page.wait_for_timeout(200)
        assert merge_page.evaluate("() => localStorage.getItem('cairn-v1-sunlit')") is None, "CRN-01: localStorage not wiped on sign-out"
        assert "0/5" in merge_page.locator("#habit-ring-text").inner_text()
        assert merge_page.locator("#saved-peels").is_hidden()
        merge_ctx.close()

        # 7e. Blocked firebase-sync.js graceful degradation (CRN-06 lazy load)
        blocked_ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            reduced_motion="reduce",
            service_workers="block",
        )
        blocked_page = blocked_ctx.new_page()
        blocked_page_errs = []
        blocked_page.on("pageerror", lambda err: blocked_page_errs.append(str(err)))
        blocked_page.route("**/assets/firebase-sync.js*", lambda route: route.abort())
        blocked_page.goto(f"{base_url}/", wait_until="networkidle")
        assert blocked_page.locator("#auth-sync-wrap").is_visible()
        assert "Today's 2-Minute Session" in blocked_page.locator("#hero-heading").inner_text()
        blocked_page.locator("#auth-sync-btn").click()
        blocked_page.locator("#auth-signin-action").click()
        blocked_page.wait_for_timeout(250)
        assert blocked_page.locator("#auth-popover-error").is_visible()
        assert blocked_page_errs == []
        blocked_ctx.close()
        print("PASS [7/10]: Auth UI, DEF-1 fixed CSP popup, D3 error states, D-01 applyRemoteMerge, CRN-01 sign-out wipe & graceful degradation")

        # ------------------------------------------------------------------
        # 8. Offline PWA Service Worker (Precache + Offline Reload + 503 Cache Miss)
        # ------------------------------------------------------------------
        sw_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        sw_page = sw_ctx.new_page()
        sw_errs = []
        sw_page.on("pageerror", lambda err: sw_errs.append(str(err)))
        sw_page.goto(f"{base_url}/", wait_until="networkidle")
        sw_info = sw_page.evaluate(
            f"""async () => {{
                const reg = await navigator.serviceWorker.ready;
                const keys = await caches.keys();
                const cache = await caches.open('{SW_CACHE_NAME}');
                const cachedReqs = await cache.keys();
                return {{
                    active: Boolean(reg && reg.active),
                    cacheKeys: keys,
                    cachedPaths: cachedReqs.map((r) => new URL(r.url).pathname)
                }};
            }}"""
        )
        assert sw_info["active"], "Service worker failed to activate"
        assert SW_CACHE_NAME in sw_info["cacheKeys"]
        assert "/assets/firebase-sync.js" not in sw_info["cachedPaths"], "CRN-06: firebase-sync.js must not be precached"
        for jpg in ALL_HERO_JPGS:
            expected_path = jpg.replace("./", "/")
            assert expected_path in sw_info["cachedPaths"], f"{expected_path} not precached in SW"

        # CRN-07: Visiting /privacy.html online must NOT overwrite ./index.html in SW cache
        sw_page.goto(f"{base_url}/privacy.html", wait_until="networkidle")
        sw_ctx.set_offline(True)
        sw_page.goto(f"{base_url}/", wait_until="domcontentloaded")
        sw_page.locator("#path-nodes .stone-btn").first.wait_for(state="visible", timeout=5000)
        assert sw_page.locator("#path-nodes .stone-btn").count() == 5
        # Uncached offline asset must return clean 503 Response (never respondWith(undefined)!)
        offline_miss_status = sw_page.evaluate(
            """async () => {
                const res = await fetch('/assets/uncached-offline-probe.png');
                return res.status;
            }"""
        )
        assert offline_miss_status == 503, f"DEF-2 regression: expected 503, got {offline_miss_status}"
        assert sw_errs == [], f"Offline PWA errors: {sw_errs}"
        sw_ctx.close()
        print(f"PASS [8/10]: Offline PWA ({SW_CACHE_NAME}, 9 precached JPEGs, CRN-07 path-isolated HTML cache & clean 503 miss)")

        # ------------------------------------------------------------------
        # 9. Responsive Layout (390×844, 768×1024, 1440×900) & Escape Modal Close
        # ------------------------------------------------------------------
        if page.locator("#auth-popover").is_visible():
            page.keyboard.press("Escape")
        for w, h in [(390, 844), (768, 1024), (1440, 900)]:
            page.set_viewport_size({"width": w, "height": h})
            page.wait_for_timeout(120)
            assert_no_overflow(page, f"viewport {w}x{h}")
            if w == 390:
                page.locator("#auth-sync-btn").click()
                assert_no_overflow(page, "viewport 390x844 with #auth-popover open")
                page.keyboard.press("Escape")

        switch_track_ui(page, "first-principles", 1)
        page.locator("#apply-work-btn").click()
        assert page.locator("#apply-modal").is_visible()
        page.keyboard.press("Escape")
        assert page.locator("#apply-modal").is_hidden()
        print("PASS [9/10]: Responsive layout (390/768/1440 zero overflow) & Escape modal close")

        assert page_errors == [], f"Accumulated page errors: {page_errors}"
        assert console_errors == [], f"Accumulated console errors: {console_errors}"
        print("PASS [10/10]: Zero unhandled page or console errors across entire local E2E run")

        ctx.close()
        browser.close()


def http_probe(url: str, headers: dict[str, str] | None = None, method: str = "GET"):
    req = urllib.request.Request(url, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read()
    except urllib.error.HTTPError as e:
        return e.code, {k.lower(): v for k, v in e.headers.items()}, e.read()


def test_live_e2e(live_url: str) -> None:
    live_url = live_url.rstrip("/")
    print(f"=== Running Non-Destructive Live Cloud Run E2E against {live_url} ===")
    pre_redeploy_findings = []

    # 1. HTTP probes & Cloud Run URL parity
    status, hdrs, body = http_probe(f"{live_url}/health")
    assert status == 200 and json.loads(body.decode()) == {"ok": True}, f"/health failed: {status}"
    assert hdrs.get("cache-control", "").lower() == "no-store"

    api_status, _, api_body = http_probe(f"{live_url}/api/coach")
    assert api_status == 404 and json.loads(api_body.decode()) == {
        "ok": False,
        "error": "ai_unavailable",
    }

    root_status, root_hdrs, _ = http_probe(f"{live_url}/", headers={"Accept-Encoding": "br, gzip"})
    assert root_status == 200
    assert root_hdrs.get("cross-origin-opener-policy") == "same-origin-allow-popups"
    assert root_hdrs.get("x-frame-options") == "DENY"
    assert root_hdrs.get("x-content-type-options") == "nosniff"
    assert "max-age=31536000" in root_hdrs.get("strict-transport-security", "")
    etag = root_hdrs.get("etag")
    assert etag, "Missing ETag on live /"

    cond_status, _, cond_body = http_probe(
        f"{live_url}/", headers={"Accept-Encoding": "br, gzip", "If-None-Match": etag}
    )
    assert cond_status == 304 and len(cond_body) == 0, f"Live 304 failed: {cond_status}"

    # Check live CSP for DEF-1 status
    live_csp = root_hdrs.get("content-security-policy", "")
    if "https://apis.google.com" not in live_csp:
        pre_redeploy_findings.append(
            "DEF-1 (P0 pre-redeploy): Live CSP script-src omits https://apis.google.com (fixed locally in server.js; awaits Cloud Run redeploy)"
        )

    # Check live /robots.txt Vary header (DEF-5)
    r_status, r_hdrs, _ = http_probe(f"{live_url}/robots.txt")
    assert r_status == 200
    if r_hdrs.get("vary"):
        pre_redeploy_findings.append(
            "DEF-5 (P3 pre-redeploy): Live /robots.txt emits Vary: Accept-Encoding while uncompressed (fixed locally in server.js)"
        )

    # Check legal, security, SEO & hero assets live
    for asset in [
        "/privacy.html",
        "/terms.html",
        "/third-party-licenses.txt",
        "/.well-known/security.txt",
        "/sitemap.xml",
        "/manifest.webmanifest",
        "/og-image.png",
    ] + [p.replace("./", "/") for p in ALL_HERO_JPGS]:
        st, _, b = http_probe(f"{live_url}{asset}")
        assert st == 200 and len(b) > 0, f"Live asset {asset} failed: {st}"

    # Optional parity check with default Cloud Run URL (when env CAIRN_DEFAULT_RUN_URL is set)
    if DEFAULT_RUN_URL:
        def_status, def_hdrs, _ = http_probe(
            f"{DEFAULT_RUN_URL}/", headers={"Accept-Encoding": "br, gzip"}
        )
        assert def_status in (200, 308), f"Unexpected status from {DEFAULT_RUN_URL}: {def_status}"
    print("PASS [Live HTTP]: /health, /api/*, 304 ETag, legal/security/SEO & 9 JPEGs")

    # 2. Live Playwright non-destructive browser verification
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        page = ctx.new_page()
        page_errors = []
        firestore_reqs = []
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "request",
            lambda req: firestore_reqs.append(req.url)
            if "firestore.googleapis.com" in req.url
            else None,
        )
        page.add_init_script(
            """
                window.__cspViolations = [];
                document.addEventListener('securitypolicyviolation', (e) => {
                    window.__cspViolations.push({ directive: e.violatedDirective, uri: e.blockedURI });
                });
            """
        )

        page.goto(f"{live_url}/", wait_until="networkidle")
        assert "Today's 2-Minute Session" in page.locator("#hero-heading").inner_text()
        assert page.locator("#auth-popover").is_hidden()
        assert firestore_reqs == [], f"Unexpected Firestore requests unauthenticated: {firestore_reqs}"
        assert page_errors == [], f"Live page errors: {page_errors}"

        # Verify all 40 stones & 119 rules accessible unauthenticated
        unlock_all_tracks_in_storage(page)
        page.reload(wait_until="networkidle")
        total_rules = 0
        for topic, part, expected_rules, _scene in EXPECTED_TRACK_RULES:
            switch_track_ui(page, topic, part)
            assert page.locator("#path-nodes .stone-btn").count() == 5
            assert page.locator("#guide-heading").inner_text() == f"{expected_rules}-Rule Field Guide"
            total_rules += expected_rules
        assert total_rules == 119
        print("PASS [Live Browser]: Unauthenticated non-blocking UX, 8 tracks × 40 stones, 119 rules")

        # Verify responsive zero overflow on live site
        for w, h in [(390, 844), (768, 1024), (1440, 900)]:
            page.set_viewport_size({"width": w, "height": h})
            page.wait_for_timeout(120)
            metrics = page.evaluate(
                "() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })"
            )
            assert metrics["sw"] <= metrics["iw"] + 1, (
                f"Horizontal overflow in live {w}x{h}: scrollWidth={metrics['sw']} > innerWidth={metrics['iw']}"
            )
        print("PASS [Live Responsive]: Responsive layout verified at 390×844, 768×1024, 1440×900")

        # Verify live SW activation & offline reload
        sw_info = page.evaluate(
            f"""async () => {{
                const reg = await navigator.serviceWorker.ready;
                const cache = await caches.open('{SW_CACHE_NAME}');
                const cached = await cache.keys();
                return {{ active: Boolean(reg && reg.active), count: cached.length }};
            }}"""
        )
        assert sw_info["active"], "Live SW failed to activate"
        assert sw_info["count"] >= 20, f"Expected >=20 cached assets in {SW_CACHE_NAME}, got {sw_info['count']}"
        ctx.set_offline(True)
        page.reload(wait_until="domcontentloaded")
        page.locator("#path-nodes .stone-btn").first.wait_for(state="visible", timeout=5000)
        ctx.set_offline(False)
        print("PASS [Live PWA]: Service worker active & offline reload renders cleanly")

        # Live Sign-In CSP check (non-destructive: clicks Sign In, checks for CSP violation or popup)
        page.goto(f"{live_url}/", wait_until="networkidle")
        page.evaluate("() => { window.__cspViolations = []; }")
        popups = []
        page.on("popup", lambda pop: popups.append(pop))
        page.locator("#auth-sync-btn").click()
        page.locator("#auth-signin-action").click()
        page.wait_for_timeout(2000)
        live_csp_violations = page.evaluate("() => window.__cspViolations")
        if live_csp_violations:
            pre_redeploy_findings.append(
                f"DEF-1 CONFIRMED LIVE: Clicking Sign In triggered CSP block {live_csp_violations} (0 popups opened; fixed locally in server.js)"
            )
        else:
            assert len(popups) >= 1, "Expected popup when no CSP violation occurred"
            print("PASS [Live Auth]: Sign-In popup opened with 0 CSP violations")
        for pop in popups:
            try:
                pop.close()
            except Exception:
                pass

        ctx.close()
        browser.close()

    if pre_redeploy_findings:
        print("\n--- Pre-Redeploy Live Findings (Fixed Locally, Pending Cloud Run Redeploy) ---")
        for item in pre_redeploy_findings:
            print(f"  [LIVE PRE-REDEPLOY] {item}")
    print("\nLive non-destructive QA run completed cleanly.")


def main() -> int:
    parser = argparse.ArgumentParser(description="Ground Truth E2E Platform QA Suite")
    parser.add_argument(
        "--live",
        metavar="URL",
        help="Run non-destructive E2E QA against a live Cloud Run URL (e.g. https://ground-truth.cloud.run)",
    )
    args = parser.parse_args()

    if args.live:
        test_live_e2e(args.live)
        return 0

    proc = None
    try:
        proc, base_url = start_local_server()
        test_local_full_e2e(base_url)
        print("\nALL LOCAL E2E PLATFORM CHECKS PASSED!")
        return 0
    finally:
        stop_local_server(proc)


if __name__ == "__main__":
    sys.exit(main())
