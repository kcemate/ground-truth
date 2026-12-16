import json, urllib.request
B = "https://ground-truth-coach.pages.dev/api/coach"
def post(p):
    req = urllib.request.Request(B, data=json.dumps(p).encode(), headers={"content-type": "application/json", "user-agent": "ground-truth-test/1.0"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.loads(r.read())
msgs = [{"role": "user", "content": "Our Monday status meeting takes an hour and nobody uses half of it."}]
step = 1
for a in [None, "About 12 people from three teams. It is supposed to keep everyone updated on project status.",
          "I guess we just need everyone to know what changed and where things are stuck.",
          "We believe: everyone must attend live. Each team lead gives a verbal update. It has to be an hour. We need slides.",
          "That is just how we have always done it.",
          "Honestly I never asked leadership."]:
    if a:
        msgs.append({"role": "user", "content": a})
    d = post({"messages": msgs, "step": step})
    step = d["step"]
    msgs.append({"role": "assistant", "content": d["reply"]})
d = post({"messages": msgs, "step": step, "finish": True})
print(json.dumps(d, indent=1))
