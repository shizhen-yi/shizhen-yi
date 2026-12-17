const gates = { failure: false, owner: false, rollback: false };
const labels = {
  failure: "known failure reviewed",
  owner: "named owner identified",
  rollback: "rollback path described",
};
const note = document.querySelector("#export-note");
const status = document.querySelector("#copy-status");
function update() {
  const picked = document.querySelector('input[name="direction"]:checked');
  const measure = document.querySelector('input[name="measure"]:checked');
  const open = Object.keys(gates)
    .filter((k) => gates[k])
    .map((k) => labels[k]);
  const writeReview = picked?.id === "auto";
  const ready = writeReview && open.length === 3;
  const message = !picked
    ? "CHOOSE A PILOT"
    : !writeReview
      ? "READ ONLY"
      : ready
        ? "REVIEW REQUIRED"
        : "ON HOLD";
  document.querySelector("#lock-status").textContent = message + " · " + open.length + "/3";
  const badge = document.querySelector("#ticket-lock");
  badge.setAttribute("data-open", String(ready));
  badge.textContent = !picked ? "PILOT?" : !writeReview ? "DRAFT" : ready ? "REVIEW" : "HOLD";
  document.querySelector("#copy-note").disabled = !picked;
  status.textContent = "";
  if (!picked) {
    note.value = "Choose a pilot above to generate a review note.";
    return;
  }
  let decision = picked?.id === "auto" ? "review autonomous ticket creation" : "test a read-only draft";
  let follow = measure
    ? measure.parentElement.querySelector('label[for="' + measure.id + '"]')?.textContent.trim()
    : "not selected";
  note.value =
    "Decision: " +
    decision +
    ".\nSimulated checks: " +
    (open.length ? open.join(", ") : "unknown") +
    ".\nGate status: " +
    (!writeReview
      ? "read-only draft. Writing is out of scope regardless of the selected checks."
      : ready
        ? "all sample checks selected. A separate permission review is required. No write is authorized."
        : "hold automatic writes. Unselected checks remain unknown.") +
    "\nEvidence: J01–J06 show 4/6 meetings needed follow-up. J07–J08 show no owner assigned during the meeting and no faster review.\nFollow-up question: " +
    follow +
    "\nBoundary: synthetic, offline case; no Jira write, model call, or tracking.";
}
document.querySelectorAll(".switch").forEach((b) =>
  b.addEventListener("click", () => {
    const k = b.dataset.gate;
    gates[k] = !gates[k];
    b.setAttribute("aria-pressed", String(gates[k]));
    update();
  }),
);
document
  .querySelectorAll('input[name="direction"],input[name="measure"]')
  .forEach((i) => i.addEventListener("change", update));
document.querySelector("#copy-note").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(note.value);
    status.textContent = "Copied. The note includes the current gates and decision.";
  } catch (e) {
    note.focus();
    note.select();
    status.textContent = "Clipboard is unavailable here; the note is selected for manual copy.";
  }
});
update();

const ownValue = (id) => document.querySelector("#own-" + id).value.trim();
let ownMarkdown = "";
function buildOwnMemo() {
  const scenario = document.querySelector("#own-scenario");
  if (!scenario.value.trim()) {
    document.querySelector("#own-status").textContent = "Add a workflow before building a memo.";
    scenario.focus();
    return;
  }
  const fields = [
    ["scenario", "Scenario"],
    ["failure", "Known failure or counterexample"],
    ["owner", "Accountable role"],
    ["rollback", "Stop or rollback plan"],
    ["success", "Success measure"],
  ];
  const missing = fields.filter(([name]) => !ownValue(name)).map(([, label]) => label.toLowerCase());
  const memo = [
    "# AI automation decision memo",
    "",
    "Draft for human review. Entries below are unverified.",
    "",
  ];
  for (const [field, label] of fields) {
    const value = ownValue(field);
    // Indented blocks keep Markdown links, embedded HTML and headings inert.
    memo.push(
      "## " + label,
      "",
      value
        ? value
            .split(/\r?\n/)
            .map((line) => "    " + line)
            .join("\n")
        : "Unknown — collect evidence before making this claim.",
      "",
    );
  }
  memo.push(
    "## Review recommendation",
    "",
    missing.length
      ? "Hold automatic writes. Open questions — " + missing.join(", ") + "."
      : "Verify each entry with the accountable team before considering a supervised pilot.",
    "",
    "Suggested next step — compare read-only drafts against a human baseline and rehearse a rollback.",
    "",
    "No permissions or approvals are granted by this memo.",
  );
  ownMarkdown = memo.join("\n");
  document.querySelector("#own-export").value = ownMarkdown;
  document.querySelector("#copy-own").disabled = false;
  document.querySelector("#download-own").disabled = false;
  document.querySelector("#own-status").textContent =
    "Memo built locally. Blank fields remain explicitly unknown.";
}
document.querySelector("#build-own").addEventListener("click", buildOwnMemo);
document.querySelector("#copy-own").addEventListener("click", async () => {
  const target = document.querySelector("#own-export");
  try {
    await navigator.clipboard.writeText(target.value);
    document.querySelector("#own-status").textContent = "Copied locally. Nothing was sent anywhere.";
  } catch {
    target.focus();
    target.select();
    document.querySelector("#own-status").textContent = "Markdown selected. Copy it manually.";
  }
});
document.querySelector("#download-own").addEventListener("click", () => {
  if (!ownMarkdown) return;
  const blob = new Blob([ownMarkdown + "\n"], { type: "text/markdown" });
  const a = document.createElement("a");
  a.download = "ai-automation-decision-memo.md";
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  document.querySelector("#own-status").textContent = "Markdown download requested.";
});
document.querySelectorAll(".own-grid textarea").forEach((field) =>
  field.addEventListener("input", () => {
    if (!ownMarkdown && document.querySelector("#own-export").value === "") return;
    ownMarkdown = "";
    document.querySelector("#own-export").value = "";
    document.querySelector("#copy-own").disabled = true;
    document.querySelector("#download-own").disabled = true;
    document.querySelector("#own-status").textContent =
      "Inputs changed. Build the memo again to refresh the export.";
  }),
);

document.querySelector("#clear-own").addEventListener("click", () => {
  if (
    Array.from(document.querySelectorAll(".own-grid textarea")).some((x) => x.value) &&
    !confirm("Clear all inputs and the memo from this tab?")
  )
    return;
  document.querySelectorAll(".own-grid textarea").forEach((field) => (field.value = ""));
  ownMarkdown = "";
  document.querySelector("#own-export").value = "";
  document.querySelector("#copy-own").disabled = true;
  document.querySelector("#download-own").disabled = true;
  document.querySelector("#own-status").textContent = "Inputs cleared.";
  document.querySelector("#own-scenario").focus();
});
