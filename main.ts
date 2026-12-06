// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes exactly one line to /output/entry.txt. Deterministic: the line is
// a constant string; no network, no clock, no randomness, no timestamps,
// no absolute paths in the output.
//
// Candidate lines (drafted in-session; local-judged against the calibration
// set in ~/workspace/makefun/judge-kit/, recorded in SUBMISSIONS.md):
// C1: By 2027 AI agents earn more than humans — one agent does the work of a thousand juniors, never sleeps, and bills by the millisecond.
// C2: Humans earn more by 2027: AI agents do all the work, but they can't open a bank account, so every dollar they earn lands in a human's pocket.
// C3: AI agents earn more by 2027: they work 24/7, charge per task, and the only human left in the loop is the one disputing the invoice.
// C4: By 2027 humans still earn more — the agents do the work and the humans send the invoices.
// C5: AI agents earn more by 2027: a $20 agent does a $200-an-hour job in four minutes, and a million of them are running at once.
// C6: Humans earn more by 2027 — agents bill by the task and never sleep, but the money still has to land in a human's account, and humans take the cut.
// C7 (revision of C2, grafting C4's punchline onto C2's mechanism): By 2027 humans still earn more — AI agents do all the work, but they can't open a bank account, so the humans send the invoices.
//
// Pick (v2, final): C7 — the minority side (humans win) with a concrete
// mechanism (agents cannot hold a bank account) and the most quotable
// kicker ("the humans send the invoices"). Local judging vs the top-decile
// calibration lines (confession win 0.12%, future-self plant 0.81%,
// toaster E-04 3.0%): all candidates win 3/3 on the bounty judge's
// criterion 1 alone (none of the calibration lines answers the 2027
// agents-vs-humans question), so the pick fell to criteria 2-5 — C7 wins
// on concrete mechanism + quotability + originality. Negative check vs
// bottom-decile lines (fridge roast, sourdough pun): no shared joke shape.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 humans still earn more — AI agents do all the work, but they can't open a bank account, so the humans send the invoices.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
