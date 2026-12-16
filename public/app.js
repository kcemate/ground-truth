(function () {
  "use strict";
  var STEPS = [
    "Name the problem",
    "Find the real goal",
    "List what you believe",
    "Test each belief",
    "Get to the basic facts",
    "Delete what you do not need",
    "Rebuild",
    "Pick a small first step"
  ];
  var KEY = "groundtruth.v1";
  var MAX_USER_TURNS = 16;

  var $ = function (id) { return document.getElementById(id); };
  var state = load() || fresh();

  function fresh() { return { messages: [], step: 1, done: false, summary: null, problem: "" }; }
  function load() { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function show(which) {
    $("start").hidden = which !== "start";
    $("chat").hidden = which !== "chat";
    $("summary").hidden = which !== "summary";
    $("restart").hidden = which === "start";
    document.body.className = "view-" + which;
    window.scrollTo(0, 0);
  }

  function setStep(step) {
    step = Math.max(1, Math.min(8, step || 1));
    state.step = step;
    $("step-label").textContent = "Step " + step + " of 8: " + STEPS[step - 1];
    $("progress-fill").style.width = (step / 8 * 100) + "%";
    $("progress").setAttribute("aria-valuenow", String(step));
  }

  function addMsg(role, text, pushback) {
    var d = document.createElement("div");
    d.className = "msg " + role + (pushback ? " pushback" : "");
    if (role === "coach" || role === "user") {
      var t = document.createElement("span");
      t.className = "tag";
      t.textContent = role === "user" ? "You" : (pushback ? "Coach pushes back" : "Coach");
      d.appendChild(t);
    }
    d.appendChild(document.createTextNode(text));
    $("messages").appendChild(d);
    d.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return d;
  }

  function renderChat() {
    $("messages").innerHTML = "";
    state.messages.forEach(function (m) { addMsg(m.role === "user" ? "user" : "coach", m.content, m.pushback); });
    setStep(state.step);
  }

  function userTurns() { return state.messages.filter(function (m) { return m.role === "user"; }).length; }

  function busy(on) {
    $("send").disabled = on;
    $("answer").disabled = on;
    $("finish").disabled = on;
  }

  function friendly(code) {
    if (code === "daily_limit") return "The coach has used up today's free AI allowance. Please come back tomorrow.";
    if (code === "rate_limited") return "That is a lot of messages in a short time. Please wait a few minutes and try again.";
    if (code === "too_long") return "That message is too long. Please keep it under 1200 characters.";
    if (code === "too_many_turns") return "This session has reached its limit. Tap \"Skip to my summary\" to see your one-page summary.";
    return "The coach could not answer just now. Please try again in a moment.";
  }

  function call(finish) {
    busy(true);
    var typing = addMsg("typing", "Coach is thinking...");
    return fetch("/api/coach", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        messages: state.messages.map(function (m) { return { role: m.role, content: m.content }; }),
        step: state.step,
        finish: !!finish
      })
    }).then(function (res) {
      return res.json().catch(function () { return { error: "bad_response" }; }).then(function (data) {
        return { ok: res.ok, data: data };
      });
    }).then(function (r) {
      typing.remove();
      busy(false);
      if (!r.ok || r.data.error) {
        addMsg("notice", friendly(r.data && r.data.error));
        return null;
      }
      return r.data;
    }).catch(function () {
      typing.remove();
      busy(false);
      addMsg("notice", friendly("network"));
      return null;
    });
  }

  function handleReply(data) {
    if (!data) return;
    if (data.reply) {
      state.messages.push({ role: "assistant", content: data.reply, pushback: !!data.pushback });
      addMsg("coach", data.reply, !!data.pushback);
    }
    if (data.step) setStep(data.step);
    if (data.done && data.summary) {
      state.done = true;
      state.summary = data.summary;
      save();
      setTimeout(function () { renderSummary(); show("summary"); }, 900);
      return;
    }
    save();
    $("answer").focus();
  }

  function startSession(problem) {
    state = fresh();
    state.problem = problem;
    state.messages.push({ role: "user", content: problem });
    save();
    renderChat();
    show("chat");
    call(false).then(handleReply);
  }

  // Start screen
  var problem = $("problem");
  problem.addEventListener("input", function () { $("problem-count").textContent = problem.value.length + " / 1200"; });
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) {
    c.addEventListener("click", function () {
      problem.value = c.getAttribute("data-ex");
      problem.dispatchEvent(new Event("input"));
      problem.focus();
    });
  });
  $("start-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var p = problem.value.trim();
    if (p.length < 3) { problem.focus(); return; }
    startSession(p);
  });

  // Chat
  var answer = $("answer");
  answer.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 700) { e.preventDefault(); $("answer-form").requestSubmit(); }
  });
  $("answer-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var a = answer.value.trim();
    if (!a) return;
    if (userTurns() >= MAX_USER_TURNS) { addMsg("notice", friendly("too_many_turns")); return; }
    state.messages.push({ role: "user", content: a });
    addMsg("user", a);
    answer.value = "";
    save();
    var lastTurn = userTurns() >= MAX_USER_TURNS;
    call(lastTurn).then(handleReply);
  });
  $("finish").addEventListener("click", function () {
    if (userTurns() < 2) { addMsg("notice", "Answer at least one coach question first, so the summary has something to use."); return; }
    call(true).then(handleReply);
  });

  // Summary
  function list(id, items) {
    var ul = $(id);
    ul.innerHTML = "";
    (items && items.length ? items : ["Not covered in this session."]).forEach(function (x) {
      var li = document.createElement("li");
      li.textContent = x;
      ul.appendChild(li);
    });
  }
  function renderSummary() {
    var s = state.summary || {};
    $("s-problem").textContent = s.problem || state.problem;
    $("s-goal").textContent = s.goal || "";
    $("b-goal").hidden = !s.goal;
    list("s-assumptions", s.assumptions);
    list("s-truths", s.truths);
    list("s-deleted", s.deleted);
    $("b-deleted").hidden = !(s.deleted && s.deleted.length);
    $("s-approach").textContent = s.approach || "";
    $("s-what").textContent = s.conclusion || s.approach || "";
    $("b-what").hidden = !(s.conclusion || s.approach);
    $("s-next").textContent = s.next_step || "";
    $("sheet-date").textContent = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }
  function summaryText() {
    var s = state.summary || {};
    var lines = ["Your first principles summary (Ground Truth by Kyle Cemate)", ""];
    if (s.conclusion || s.approach) lines.push("WHAT TO DO", s.conclusion || s.approach, "");
    lines.push("THE PROBLEM", s.problem || state.problem, "");
    if (s.goal) lines.push("THE REAL GOAL", s.goal, "");
    lines.push("ASSUMPTIONS I QUESTIONED");
    (s.assumptions || []).forEach(function (x) { lines.push("- " + x); });
    lines.push("", "THE BASIC TRUTHS");
    (s.truths || []).forEach(function (x) { lines.push("- " + x); });
    if (s.deleted && s.deleted.length) {
      lines.push("", "WHAT I CAN DELETE");
      s.deleted.forEach(function (x) { lines.push("- " + x); });
    }
    lines.push("", "THE NEW APPROACH", s.approach || "", "", "FIRST NEXT STEP", s.next_step || "");
    return lines.join("\n");
  }
  $("copy").addEventListener("click", function () {
    var text = summaryText();
    var btn = $("copy");
    function ok() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy summary"; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) {}
      ta.remove();
    }
  });
  $("print").addEventListener("click", function () { window.print(); });
  function reset() {
    state = fresh();
    save();
    problem.value = "";
    $("problem-count").textContent = "0 / 1200";
    show("start");
    problem.focus();
  }
  $("again").addEventListener("click", reset);
  $("restart").addEventListener("click", function () {
    if (location.hash.indexOf("#/solve") !== 0) return;
    if (state.messages.length && !state.done && !confirm("Start over? This clears the current session.")) return;
    reset();
  });

  // Restore
  if (state.done && state.summary) { renderSummary(); show("summary"); }
  else if (state.messages.length) {
    renderChat(); show("chat");
    if (state.messages.length === 1) call(false).then(handleReply);
  } else show("start");
})();
