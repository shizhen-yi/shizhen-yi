// Decision Lab. Synthetic fixtures and reference checks for a code review exercise.
// Each check accepts a proposed output and decides whether it meets this case's rule.
import assert from "node:assert/strict";
import { isDeepStrictEqual as equal } from "node:util";

const claim = "Power adapter included.";
const row = { E3: 1884, E4: 1886 };
const quote = "I wanted to wait for his stone to cross the river.";
const original = { id: 1, file: "draft-v3.pdf", time: "Tomorrow morning" };
const revised = { ...original, time: "Wednesday afternoon" };
const readings = [
  { arcs: 2, score: 77 },
  { arcs: 2, score: 55 },
];

const exercises = [
  {
    title: "Manual Studio / source agreement",
    weak: (x) => x.draft === x.spec,
    check: (x) => x.draft === x.spec && x.spec === x.packingList,
    good: { draft: claim, spec: claim, packingList: claim },
    trap: { draft: claim, spec: claim, packingList: "Sold separately." },
    extra: { draft: claim, spec: claim, packingList: null },
  },
  {
    title: "Batch Proof / row identity",
    weak: (x) => Object.values(row).includes(x.year),
    check: (x) => Object.hasOwn(row, x.id) && row[x.id] === x.year,
    good: { id: "E3", year: 1884 },
    trap: { id: "E3", year: 1886 },
    extra: { id: "E9", year: 1884 },
  },
  {
    title: "Signal Cube / accessible readings",
    weak: (x) => x.every((item, i) => item.arcs === readings[i]?.arcs),
    check: (x) => equal(x, readings),
    good: readings.map((r) => ({ ...r })),
    trap: [{ arcs: 2 }, { arcs: 2 }],
    extra: [readings[0], readings[0]],
  },
  {
    title: "FrameLog / selected credits only",
    weak: (x) => ["A", "C"].every((person) => x.includes(person)),
    check: (x) => equal([...x].sort(), ["A", "C"]),
    good: ["C", "A"],
    trap: ["A", "B", "C"],
    extra: ["A", "C", "C"],
  },
  {
    title: "Creator / exact quotation",
    weak: (x) => x.includes("stone") && x.includes("river"),
    check: (x) => x === quote,
    good: quote,
    trap: quote.replace("his", "the"),
    extra: quote.replace("his ", ""),
  },
  {
    title: "AI PM Skill / readiness for a write-access review",
    weak: (x) => x.requested,
    check: (x) => x.requested && x.failureReviewed && x.ownerConfirmed && x.rollbackTested,
    good: { requested: true, failureReviewed: true, ownerConfirmed: true, rollbackTested: true },
    trap: { requested: true, failureReviewed: true, ownerConfirmed: false, rollbackTested: false },
    extra: { requested: true, failureReviewed: true, ownerConfirmed: true, rollbackTested: false },
  },
  {
    title: "Zhiji / revise one task",
    weak: (x) => x.some((item) => item.time === revised.time),
    check: (x) => equal(x, [revised]),
    good: [{ ...revised }],
    trap: [original, revised],
    extra: [{ ...revised, file: null }],
  },
  {
    title: "Paper Receipts / release the next letter",
    weak: (x) => x.sent,
    check: (x) => x.sent && x.complete === true,
    good: { sent: true, complete: true },
    trap: { sent: true, complete: null },
    extra: { sent: true, complete: false },
  },
];

const [mode = "check", id] = process.argv.slice(2);
if (!["weak", "check"].includes(mode) || (id && !/^[1-8]$/.test(id))) {
  console.error("Usage: node review.mjs [weak|check] [1-8]");
  process.exit(2);
}
let defects = 0,
  count = 0;
for (const [index, exercise] of exercises.entries()) {
  if (id && Number(id) !== index + 1) continue;
  const { title, good, trap, extra } = exercise;
  const fails = [];
  for (const [label, sample, expected] of [
    ["valid", good, true],
    ["counterexample", trap, false],
    ["variant", extra, false],
  ]) {
    count++;
    const input = structuredClone(sample);
    const result = exercise[mode](input);
    assert.deepEqual(input, sample, title + " changed its input");
    if (result !== expected) fails.push(label);
  }
  defects += fails.length;
  console.log(
    String(index + 1).padStart(2, "0"),
    title,
    fails.length ? "FAIL · " + fails.join(", ") : "PASS",
  );
}
console.log(`${count - defects}/${count} checks passed`);
if (defects) process.exitCode = 1;
