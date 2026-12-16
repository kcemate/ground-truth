// Local test: runs the Pages Function with a stubbed AI model and KV store. No live calls.
import fs from "fs";
let src = fs.readFileSync("../functions/api/coach.js", "utf8");
src = src.replace(/export async function/g, "async function");
const mod = await import("data:text/javascript;base64," + Buffer.from(src + "\nexport { onRequestPost };").toString("base64"));

const kv = new Map();
const calls = [];
const env = {
  USAGE: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } },
  AI: {
    run: async (model, opts) => {
      const sys = opts.messages[0].content;
      calls.push(sys);
      if (/Write the summary JSON now|one-page first principles summary/.test(sys) || /summary JSON/.test(sys)) {
        return { response: JSON.stringify({ problem: "You have a Monday meeting that takes an hour.", goal: "You want everyone to know what changed.", assumptions: ["everyone must attend live"], truths: ["updates could be written"], deleted: ["slides"], approach: "Written updates plus a short blocker meeting.", next_step: "Try it this Monday." }) };
      }
      const m = sys.match(/step (\d+): /);
      const step = m ? +m[1] : 0;
      if (step === 7) return { response: JSON.stringify({ reply: "Drop the slides and the round robin updates. Have team leads post a short written update by Monday 9am, and meet 20 minutes only for blockers. This follows from the facts that updates can be written and blockers are the only part where people talk. Does this fit? Anything I got wrong? Is there anything else?", step: 3 }) };
      if (step === 8) return { response: JSON.stringify({ reply: "This Monday, ask each team lead to post a written update by 9am and hold a 20 minute blocker meeting.", step: 8 }) };
      return { response: JSON.stringify({ reply: "That is a habit, not a reason. How do you know that is true?", step: 1, pushback: true }) };
    },
  },
};

async function post(body) {
  const req = new Request("https://x/api/coach", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const res = await mod.onRequestPost({ request: req, env });
  return { status: res.status, data: await res.json() };
}

async function session(problem, answers) {
  const msgs = [{ role: "user", content: problem }];
  const log = ["PERSON: " + problem];
  for (let i = 0; i <= answers.length; i++) {
    const { status, data } = await post({ messages: msgs, step: 1 });
    if (status !== 200) { log.push("HTTP " + status + " " + JSON.stringify(data)); break; }
    log.push("COACH (step " + data.step + ")" + (data.pushback ? " [PUSHBACK]" : "") + ": " + data.reply);
    if (data.done) { log.push("SUMMARY: " + JSON.stringify(data.summary, null, 1)); break; }
    msgs.push({ role: "assistant", content: data.reply });
    if (i === answers.length) { log.push("[no summary after last answer]"); break; }
    msgs.push({ role: "user", content: answers[i] });
    log.push("PERSON: " + answers[i]);
  }
  return log.join("\n");
}

const answers = ["About 12 people.", "They need to know what changed.", "Everyone must attend live.", "That is how we have always done it.", "Updates could be written.", "Cut slides.", "Yes, that fits.", "Okay, I will try it."];
console.log("=== normal opening ===");
console.log(await session("Our Monday status meeting takes an hour and nobody uses half of it.", answers));
console.log("\n=== opening that states the goal ===");
console.log(await session("My team spends six hours a week on status reports. My goal is that managers know what changed and where things are stuck, and I want that without the long reports.", answers));
console.log("\nmodel calls:", calls.length, " reserved neurons:", [...kv.values()]);
