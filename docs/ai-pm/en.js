const gates = { failure: false, owner: false, rollback: false };
const labels = { failure: "failure reviewed", owner: "named owner", rollback: "rollback path" };
const note = document.querySelector("#export-note");
const status = document.querySelector("#copy-status");
function update() {
  const picked = document.querySelector('input[name="direction"]:checked');
  const measure = document.querySelector('input[name="measure"]:checked');
  const open = Object.keys(gates)
    .filter((k) => gates[k])
    .map((k) => labels[k]);
  const locked = open.length < 3;
  document.querySelector("#lock-status").textContent = locked
    ? "CREATE TICKET · LOCKED"
    : "CREATE TICKET · UNLOCKED";
  document.querySelector("#ticket-lock").setAttribute("data-open", String(!locked));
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
    ".\nChecks confirmed: " +
    (open.length ? open.join(", ") : "none yet") +
    ".\nGate status: " +
    (locked
      ? "ticket creation remains locked."
      : "all three checks passed in this simulation. Production access still requires review.") +
    "\nEvidence: J01–J06 show 4/6 meetings needed follow-up. J07–J08 show wrong assignment and no faster review.\nFollow-up question: " +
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
