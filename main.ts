// Explaining a modern job to Grandma, in one line she can picture.
// The brief asks for 25 words or fewer; the gate allows 1 to 200 chars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// "Secret language" makes programming sound like a family mystery, the
// shop till gives her a concrete picture, and the boss line lands the
// gentle self-deprecation a grandma would nod along to. Ending on
// "Grandma" keeps it spoken to her, not about her.
const line =
  "I talk to computers in their secret language so the shop till works, and the boss calls that a career, Grandma.";

const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`explanation is ${words} words, brief allows 25`);
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`explanation is ${line.length} chars, gate allows 1-200`);
}
if (line.includes("\n")) {
  throw new Error("the explanation must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt changed on the way out");
}
console.log(`grandma explanation verified: ${words}/25 words, ${line.length}/200 chars`);
