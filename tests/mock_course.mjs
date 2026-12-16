// Local stub test for /api/practice and the final coach /api/coach. No live AI calls.
import fs from "fs";
async function load(path, names) {
  let src = fs.readFileSync(path, "utf8").replace(/export async function/g, "async function");
  return import("data:text/javascript;base64," + Buffer.from(src + "\nexport { " + names.join(", ") + " };").toString("base64"));
}
const holder = {};
const practice = await load("../functions/api/practice.js", ["onRequestPost"]);
const coach = await load("../functions/api/coach.js", ["onRequestPost"]);

function mkEnv(kv, budget) {
  const calls = [];
  return {
    calls,
    env: {
      DAILY_NEURON_BUDGET: budget,
      USAGE: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } },
      AI: { run: async (model, opts) => {
        calls.push(opts);
        const sys = opts.messages[0].content;
        if (/summary JSON/.test(sys)) return { response: JSON.stringify({ problem: "p", goal: "g", assumptions: ["a"], truths: ["t"], deleted: ["d"], approach: "n", next_step: "s" }) };
        const m = sys.match(/step (\d+): /);
        const step = m ? +m[1] : 0;
        if (step === 7) return { response: JSON.stringify({ reply: "Drop the slides. Use written updates. This follows from the facts. Does this fit? Anything I got wrong?" }) };
        return { response: JSON.stringify({ reply: "Stub reply. What did you check?", step }) };
      } },
    },
  };
}
async function post(mod, body) {
  const req = new Request("https://x/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const res = await mod.onRequestPost({ request: req, env: holder.env });
  return { status: res.status, data: await res.json() };
}

// Practice
const kv = new Map();
let m = mkEnv(kv);
holder.env = m.env;
let r = await post(practice, { lesson: 4, messages: [{ role: "user", content: "I believe I need a certificate before moving teams." }] });
console.log("practice turn 1:", r.status, JSON.stringify(r.data));
r = await post(practice, { lesson: 4, messages: [{ role: "user", content: "a" }, { role: "assistant", content: "b" }, { role: "user", content: "c" }] });
console.log("practice turn 2:", r.status, JSON.stringify(r.data));
r = await post(practice, { lesson: 4, messages: [{ role: "user", content: "a" }, { role: "assistant", content: "b" }, { role: "user", content: "c" }, { role: "assistant", content: "d" }, { role: "user", content: "e" }] });
console.log("practice turn 3 (should fail):", r.status, JSON.stringify(r.data));
r = await post(practice, { lesson: 12, messages: [{ role: "user", content: "x" }] });
console.log("practice lesson 12 (should fail):", r.status, JSON.stringify(r.data));
r = await post(practice, { lesson: 3, messages: [{ role: "user", content: "x".repeat(1300) }] });
console.log("practice too long:", r.status, JSON.stringify(r.data));
console.log("practice model calls:", m.calls.length, "kv:", [...kv.entries()]);

// Shared cap: budget exhausted blocks both
const kv2 = new Map([["neurons:" + new Date().toISOString().slice(0, 10), "7990"]]);
m = mkEnv(kv2);
holder.env = m.env; holder.env = m.env;
r = await post(practice, { lesson: 1, messages: [{ role: "user", content: "We always do it this way." }] });
console.log("practice near cap:", r.status, JSON.stringify(r.data), "model calls:", m.calls.length);
r = await post(coach, { messages: [{ role: "user", content: "Our Monday status meeting takes an hour and nobody uses half of it." }] });
console.log("coach near cap:", r.status, JSON.stringify(r.data), "model calls:", m.calls.length);

// Final coach full session through /api/coach
const kv3 = new Map();
m = mkEnv(kv3);
holder.env = m.env;
const msgs = [{ role: "user", content: "Our Monday status meeting takes an hour and nobody uses half of it." }];
const answers = ["About 12 people.", "They need to know what changed.", "Everyone must attend live.", "That is how we have always done it.", "Updates could be written.", "Cut slides.", "Yes, that fits.", "Okay."];
for (let i = 0; i <= answers.length; i++) {
  r = await post(coach, { messages: msgs });
  console.log("coach reply:", r.status, "step", r.data.step, r.data.done ? "DONE summary keys " + Object.keys(r.data.summary).join(",") : JSON.stringify(r.data.reply));
  if (r.data.done) break;
  msgs.push({ role: "assistant", content: r.data.reply });
  if (i < answers.length) msgs.push({ role: "user", content: answers[i] });
}
console.log("coach kv:", [...kv3.entries()]);
