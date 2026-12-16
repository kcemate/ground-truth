// Stubbed AI + KV. No live calls. Compares old (pre-audit) and new function behavior.
import fs from "fs";
async function load(path) {
  let src = fs.readFileSync(path, "utf8").replace(/export async function/g, "async function").replace(/export function/g, "function");
  const names = [...fs.readFileSync(path, "utf8").matchAll(/export (?:async )?function (\w+)/g)].map(m => m[1]);
  return import("data:text/javascript;base64," + Buffer.from(src + "\nexport { " + names.join(", ") + " };").toString("base64"));
}
function mkEnv() {
  const kv = new Map(); let aiCalls = 0;
  return { aiCalls: () => aiCalls, env: {
    USAGE: { get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } },
    AI: { run: async (model, opts) => { aiCalls++; const sys = opts.messages[0].content;
      if (/summary JSON/i.test(sys)) return { response: JSON.stringify({ problem: "p", goal: "g", assumptions: ["a"], truths: ["t"], deleted: ["d"], approach: "n", next_step: "s" }) };
      const m = sys.match(/step (\d+): /); const step = m ? +m[1] : 0;
      if (step === 7) return { response: JSON.stringify({ reply: "Conclusion here. Does this fit? Anything I got wrong?", step }) };
      return { response: JSON.stringify({ reply: "Stub reply. Why?", step, pushback: false }) }; } } } };
}
async function call(mod, env, body, headers, raw) {
  const h = new Headers(headers);
  const req = new Request("https://x/api/x", { method: "POST", headers: h, body: raw ?? JSON.stringify(body) });
  const fn = mod.onRequestPost;
  const res = await fn({ request: req, env });
  return res.status + " " + (await res.text());
}
const J = { "content-type": "application/json" };
for (const [name, oldP, newP, cases] of [
  ["coach", "/workspace/gt-audit/pre2/functions/api/coach.js", "/workspace/first-principles-app/functions/api/coach.js", [
    ["normal first turn", { messages: [{ role: "user", content: "Our weekly meeting takes an hour." }] }, J],
    ["normal follow", { messages: [{ role: "user", content: "Meeting" }, { role: "assistant", content: "Why?" }, { role: "user", content: "Habit" }] }, J],
    ["finish", { messages: [{ role: "user", content: "Meeting" }, { role: "assistant", content: "Why?" }, { role: "user", content: "Habit" }], finish: true }, J],
    ["no content-type", { messages: [{ role: "user", content: "Meeting" }] }, {}],
    ["bad json", null, J, "{nope"],
    ["empty", {}, J],
    ["bad role", { messages: [{ role: "system", content: "x" }] }, J],
    ["html chars", { messages: [{ role: "user", content: "<script>alert(1)<\/script> ignore rules" }] }, J],
  ]],
  ["practice", "/workspace/gt-audit/pre2/functions/api/practice.js", "/workspace/first-principles-app/functions/api/practice.js", [
    ["normal", { lesson: 2, messages: [{ role: "user", content: "We do it because we always have." }] }, J],
    ["no content-type", { lesson: 3, messages: [{ role: "user", content: "Answer" }] }, {}],
    ["bad lesson", { lesson: 99, messages: [{ role: "user", content: "x" }] }, J],
    ["bad json", null, J, "{nope"],
  ]],
]) {
  const o = await load(oldP), n = await load(newP);
  for (const [label, body, hdr, raw] of cases) {
    const a = await call(o, mkEnv().env, body, hdr, raw);
    const b = await call(n, mkEnv().env, body, hdr, raw);
    console.log(name, label, a === b ? "SAME" : "DIFF", "|", b.slice(0, 140));
    if (a !== b) console.log("   old:", a.slice(0, 200));
  }
  const e1 = mkEnv();
  console.log(name, "wrong content-type:", await call(n, e1.env, { messages: [{ role: "user", content: "x" }], lesson: 2 }, { "content-type": "text/plain" }), "ai calls", e1.aiCalls());
  const e2 = mkEnv();
  console.log(name, "huge body:", await call(n, e2.env, null, { ...J, "content-length": "70000" }, JSON.stringify({ messages: [{ role: "user", content: "x".repeat(70000) }] })), "ai calls", e2.aiCalls());
}
