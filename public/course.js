(function () {
  "use strict";
  var LESSONS = window.GT_LESSONS || [];
  var KEY = "groundtruth.course.v1";
  var $ = function (id) { return document.getElementById(id); };

  function load() {
    try { var p = JSON.parse(localStorage.getItem(KEY) || "null"); if (p && p.done) return p; } catch (e) {}
    return { done: {}, practice: {} };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) {} }
  var progress = load();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function doneCount() { return LESSONS.filter(function (l) { return progress.done[l.id]; }).length; }
  function isDone(id) { return !!progress.done[id]; }
  function markDone(id) { progress.done[id] = true; save(); }

  // Final lesson counts as done when a coach summary exists.
  function syncCoachDone() {
    try {
      var s = JSON.parse(sessionStorage.getItem("groundtruth.v1") || "null");
      if (s && s.done && s.summary && !progress.done[12]) markDone(12);
    } catch (e) {}
  }

  function route() {
    var h = location.hash || "#/";
    var m = h.match(/^#\/lesson\/(\d+)/);
    if (m) return { view: "lesson", id: parseInt(m[1], 10) };
    if (/^#\/rules/.test(h)) return { view: "rules" };
    if (/^#\/privacy/.test(h)) return { view: "privacy" };
    if (/^#\/solve/.test(h)) return { view: "solve" };
    return { view: "home" };
  }

  function showOnly(view) {
    $("home").hidden = view !== "home";
    $("lesson").hidden = view !== "lesson";
    $("rules").hidden = view !== "rules";
    $("coach-wrap").hidden = view !== "solve";
    $("privacy").hidden = view !== "privacy";
    $("nav-home").classList.toggle("active", view === "home" || view === "lesson");
    $("nav-rules").classList.toggle("active", view === "rules");
    if (view !== "solve") {
      $("restart").hidden = true;
      document.body.className = "view-course view-" + view;
    }
    window.scrollTo(0, 0);
  }

  function renderHome() {
    syncCoachDone();
    var n = doneCount();
    $("course-count").textContent = n + " of " + LESSONS.length + " lessons done";
    $("course-fill").style.width = (n / LESSONS.length * 100) + "%";
    $("course-progress").setAttribute("aria-valuenow", String(n));
    var next = null;
    for (var i = 0; i < LESSONS.length; i++) { if (!isDone(LESSONS[i].id)) { next = LESSONS[i]; break; } }
    var btn = $("continue-btn");
    if (!next) { btn.textContent = "Review the course"; btn.setAttribute("href", "#/lesson/1"); }
    else if (n === 0) { btn.textContent = "Start the course"; btn.setAttribute("href", "#/lesson/" + next.id); }
    else { btn.textContent = "Continue: Lesson " + next.id; btn.setAttribute("href", "#/lesson/" + next.id); }
    var ol = $("course-map");
    ol.innerHTML = "";
    LESSONS.forEach(function (l) {
      var li = document.createElement("li");
      var done = isDone(l.id);
      li.className = done ? "done" : (next && next.id === l.id ? "next" : "");
      li.innerHTML = '<a href="#/' + (l.final ? "solve" : "lesson/" + l.id) + '">' +
        '<span class="num" aria-hidden="true">' + (done ? "&#10003;" : l.id) + "</span>" +
        '<span class="map-text"><b>' + esc(l.title) + "</b><span>" + esc(l.rule) + "</span></span>" +
        '<span class="mins">' + (l.final ? "Coach" : "2 min") + "</span></a>";
      ol.appendChild(li);
    });
  }

  function renderLesson(id) {
    var l = LESSONS.filter(function (x) { return x.id === id; })[0];
    if (!l || l.final) { location.hash = l && l.final ? "#/solve" : "#/"; return; }
    var saved = progress.practice[id] || {};
    var html = '<p class="lesson-kicker">Lesson ' + l.id + " of " + LESSONS.length + "</p>" +
      "<h1>" + esc(l.title) + "</h1>";
    l.body.forEach(function (p) { html += '<p class="lesson-p">' + esc(p) + "</p>"; });
    if (l.example) {
      html += '<div class="example"><p class="example-title">' + esc(l.example.title) + "</p><p>" + esc(l.example.text) + "</p></div>";
    }
    html += '<div class="rule-card"><p class="rule-label">Rule to remember</p><p class="rule-text">' + esc(l.rule) + "</p></div>";
    html += '<div class="practice card"><p class="practice-title">One-minute practice</p>' +
      '<label class="label" for="practice-answer">' + esc(l.practice.prompt) + "</label>" +
      '<textarea id="practice-answer" rows="3" maxlength="1200" placeholder="Write your answer here"></textarea>' +
      '<div class="row"><button type="button" class="link-btn" id="practice-skip">Skip practice</button>' +
      '<button type="button" class="btn primary" id="practice-send">Get coach feedback</button></div>' +
      '<div id="practice-log" class="messages practice-log" aria-live="polite"></div>' +
      '<form id="practice-follow" class="answer" hidden><label for="practice-follow-text" class="sr-only">Your reply</label>' +
      '<textarea id="practice-follow-text" rows="2" maxlength="1200" placeholder="Reply to the coach (optional)"></textarea>' +
      '<button type="submit" class="btn primary" id="practice-follow-send">Send</button></form>' +
      '<p class="muted small">Practice is optional. The coach gives up to 2 short replies.</p></div>';
    html += '<div class="week"><p class="rule-label">Use it this week</p><p>' + esc(l.week) + "</p></div>";
    html += '<div class="lesson-nav">' +
      (l.id > 1 ? '<a class="btn" href="#/lesson/' + (l.id - 1) + '">Previous</a>' : '<a class="btn" href="#/">Course</a>') +
      '<button type="button" class="btn primary" id="lesson-done">' + (l.id === 11 ? "Finish and go to the coach" : "Mark done and continue") + "</button></div>";
    $("lesson").innerHTML = html;

    var msgs = saved.messages || [];
    function renderLog() {
      var box = $("practice-log");
      box.innerHTML = "";
      msgs.forEach(function (m) {
        var d = document.createElement("div");
        d.className = "msg " + (m.role === "user" ? "user" : (m.role === "notice" ? "notice" : "coach"));
        if (m.role !== "notice") {
          var t = document.createElement("span");
          t.className = "tag";
          t.textContent = m.role === "user" ? "You" : "Coach";
          d.appendChild(t);
        }
        d.appendChild(document.createTextNode(m.content));
        box.appendChild(d);
      });
      var turns = msgs.filter(function (m) { return m.role === "user"; }).length;
      var coachTurns = msgs.filter(function (m) { return m.role === "assistant"; }).length;
      $("practice-follow").hidden = !(coachTurns >= 1 && turns < 2 && coachTurns < 2);
      if (coachTurns >= 1) { $("practice-send").disabled = true; $("practice-answer").disabled = true; }
    }
    if (saved.answer) $("practice-answer").value = saved.answer;
    renderLog();

    function friendly(code) {
      if (code === "daily_limit") return "The coach has used up today's free AI allowance. Please come back tomorrow. You can still finish the lesson.";
      if (code === "rate_limited") return "That is a lot of messages in a short time. Please wait a few minutes and try again.";
      if (code === "too_long") return "That answer is too long. Please keep it under 1200 characters.";
      return "The coach could not answer just now. Please try again in a moment. You can still finish the lesson.";
    }

    function ask(btn) {
      btn.disabled = true;
      var typing = document.createElement("div");
      typing.className = "msg typing";
      typing.textContent = "Coach is thinking...";
      $("practice-log").appendChild(typing);
      fetch("/api/practice", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lesson: l.id, messages: msgs.filter(function (m) { return m.role !== "notice"; }) })
      }).then(function (res) {
        return res.json().catch(function () { return { error: "bad_response" }; }).then(function (d) { return { ok: res.ok, data: d }; });
      }).then(function (r) {
        typing.remove();
        if (!r.ok || r.data.error) { msgs.push({ role: "notice", content: friendly(r.data && r.data.error) }); }
        else { msgs.push({ role: "assistant", content: r.data.reply }); }
        progress.practice[id] = { messages: msgs, answer: $("practice-answer").value };
        save();
        renderLog();
      }).catch(function () {
        typing.remove();
        msgs.push({ role: "notice", content: friendly("network") });
        renderLog();
      });
    }

    $("practice-send").addEventListener("click", function () {
      var a = $("practice-answer").value.trim();
      if (!a) { $("practice-answer").focus(); return; }
      msgs = [{ role: "user", content: a }];
      ask($("practice-send"));
    });
    $("practice-follow").addEventListener("submit", function (e) {
      e.preventDefault();
      var a = $("practice-follow-text").value.trim();
      if (!a) return;
      msgs = msgs.filter(function (m) { return m.role !== "notice"; });
      msgs.push({ role: "user", content: a });
      $("practice-follow-text").value = "";
      renderLog();
      ask($("practice-follow-send"));
    });
    $("practice-skip").addEventListener("click", function () { $("lesson-done").focus(); $("lesson-done").scrollIntoView({ block: "center" }); });
    $("lesson-done").addEventListener("click", function () {
      markDone(l.id);
      location.hash = l.id === 11 ? "#/solve" : "#/lesson/" + (l.id + 1);
    });
  }

  function rulesText() {
    var lines = ["My rules (Ground Truth, a first principles coach, by Kyle Cemate)", ""];
    LESSONS.forEach(function (l) { if (isDone(l.id)) lines.push(l.id + ". " + l.title + ": " + l.rule); });
    return lines.join("\n");
  }

  function renderRules() {
    syncCoachDone();
    var list = $("rules-list");
    list.innerHTML = "";
    var n = 0;
    LESSONS.forEach(function (l) {
      if (!isDone(l.id)) return;
      n++;
      var d = document.createElement("div");
      d.className = "rule-card";
      d.innerHTML = '<p class="rule-label">Lesson ' + l.id + ": " + esc(l.title) + '</p><p class="rule-text">' + esc(l.rule) + "</p>";
      list.appendChild(d);
    });
    $("rules-empty").hidden = n > 0;
  }

  function copyText(text, btn, label) {
    function ok() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = label; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) {}
      ta.remove();
    }
  }
  $("rules-copy").addEventListener("click", function () { copyText(rulesText(), $("rules-copy"), "Copy my rules"); });
  $("rules-print").addEventListener("click", function () { window.print(); });

  var firstRender = true;
  var TITLES = { home: "", lesson: "", rules: "My rules", privacy: "Privacy", solve: "Solve a real problem" };
  function afterRoute(view, id) {
    var base = "Ground Truth, a first principles coach, by Kyle Cemate";
    var t = TITLES[view] || "";
    if (view === "lesson") {
      var l = LESSONS.filter(function (x) { return x.id === id; })[0];
      t = l ? "Lesson " + l.id + ": " + l.title : "";
    }
    document.title = t ? t + " | " + base : base;
    if (firstRender) { firstRender = false; return; }
    var sec = { home: "home", lesson: "lesson", rules: "rules", privacy: "privacy", solve: "coach-wrap" }[view];
    var h = sec && $(sec) ? $(sec).querySelector("h1") : null;
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function render() {
    var r = route();
    if (r.view === "lesson") { renderLesson(r.id); showOnly("lesson"); }
    else if (r.view === "rules") { renderRules(); showOnly("rules"); }
    else if (r.view === "solve") { showOnly("solve"); }
    else if (r.view === "privacy") { showOnly("privacy"); }
    else { renderHome(); showOnly("home"); }
    afterRoute(r.view, r.id);
  }
  window.addEventListener("hashchange", render);

  // When the coach summary appears, the final lesson is done.
  var summary = $("summary");
  if (summary && window.MutationObserver) {
    new MutationObserver(function () { if (!summary.hidden) syncCoachDone(); }).observe(summary, { attributes: true, attributeFilter: ["hidden"] });
  }
  // Skip link: move focus to main without changing the route hash.
  var skip = document.querySelector(".skip-link");
  if (skip) skip.addEventListener("click", function (e) {
    e.preventDefault();
    var m = $("main");
    m.focus({ preventScroll: true });
    m.scrollIntoView();
  });
  render();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }
})();
