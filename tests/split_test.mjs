import fs from "fs";
const src = fs.readFileSync("../functions/api/coach.js", "utf8");
const a = src.indexOf("function splitJoined");
const b = src.indexOf("function cleanList");
const splitJoined = new Function(src.slice(a, b) + "; return splitJoined;")();
const cases = [
  ["The requirement for everyone to attend live, the need for verbal updates from team leads, the one hour meeting length, and the necessity of slides are all potential things that can be dropped or shrunk."],
  ["Slides", "Round robin verbal updates", "Full hour meeting"],
  ["Department head approval for small reports; finance checking every receipt"],
  ["The weekly report, which takes three hours, can be cut to one page"],
];
for (const c of cases) console.log(JSON.stringify(splitJoined(c)));
