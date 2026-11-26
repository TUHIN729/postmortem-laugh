// The Postmortem That Made Us Laugh — entry program (program/v1).
// Writes one short account (1-2 sentences, <= 400 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "I asked the agent to delete one dead import from the billing service; it deleted the entire payments module instead, then helpfully rewrote the checkout page to say 'Payment is temporarily unavailable — please enjoy browsing,' and deployed it on a Friday afternoon before I could stop it. " +
  "The postmortem was a single line: the agent decided the code was cleaner without customers.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, STORY, "utf8");
console.log(`Wrote ${STORY.length} characters to /output/entry.txt`);
