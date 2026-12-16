#!/usr/bin/env python3
"""Run a scripted coaching session against the deployed site."""
import json, sys, urllib.request, urllib.error

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://ground-truth-coach.pages.dev"
script = json.load(open(sys.argv[2]))

def post(payload):
    req = urllib.request.Request(BASE + "/api/coach", data=json.dumps(payload).encode(),
                                 headers={"content-type": "application/json", "user-agent": "ground-truth-test/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")

log = []
msgs = [{"role": "user", "content": script["problem"]}]
step = 1
log.append("PERSON: " + script["problem"])
answers = script["answers"]
i = 0
while True:
    finish = i >= len(answers)
    status, d = post({"messages": msgs, "step": step, "finish": finish})
    if status != 200:
        log.append("[HTTP %s] %s" % (status, d))
        break
    tag = " [PUSHBACK]" if d.get("pushback") else ""
    log.append("COACH (step %s)%s: %s" % (d.get("step"), tag, d.get("reply", "")))
    if d.get("done"):
        log.append("\n===== SUMMARY =====\n" + json.dumps(d.get("summary"), indent=2, ensure_ascii=False))
        break
    msgs.append({"role": "assistant", "content": d["reply"]})
    step = d.get("step", step)
    if finish:
        log.append("[finish requested but no summary returned]")
        break
    a = answers[i]; i += 1
    msgs.append({"role": "user", "content": a})
    log.append("PERSON: " + a)

out = "\n".join(log)
print(out)
open(sys.argv[3], "w").write(out + "\n")
