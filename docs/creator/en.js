"use strict";
const SAMPLE = `When the little train rang, I was kneeling beside a river only as wide as a finger. He had drawn it in the sand with a twig.

We were meant to ride the train. I bought two tickets and chose the window seat. He noticed a white stone by the path.

I wanted to wait for his stone to cross the river.

The last stone was large. He asked me to lift the leaf with him, from both sides.`;
const QUOTE = "I wanted to wait for his stone to cross the river.";
const $ = (id) => document.getElementById(id);
const source = $("source"),
  draft = $("article"),
  quote = $("quote");
const fold = $("ignoreWhitespace"),
  fields = [source, draft, quote];
let sample = true,
  lastResult = "";
function count() {
  for (const [id, field] of [
    ["sourceCount", source],
    ["draftCount", draft],
  ]) {
    const n = Array.from(field.value).length;
    $(id).textContent = n.toLocaleString() + (n === 1 ? " character" : " characters");
  }
}
function normalize(s) {
  return fold.checked ? s.replace(/\s+/gu, " ") : s;
}
// Use the same literal and context checks as the full editor.
function matchesIn(text, phrase, raw = text) {
  // Keep offsets aligned with normalize(). A single grouping space still
  // matters at a quote boundary, even when spaces inside the quote are folded.
  const boundaries = fold.checked && /[\u00a0\u2009\u202f]/u.test(raw)
    ? raw.replace(/\s+/gu, run => /^[\u00a0\u2009\u202f]$/u.test(run) ? run : " ")
    : text;
  return typeof inspectQuote === "function" ? inspectQuote(text, phrase, boundaries) : null;
}
function quoteMatch(hit) {
  if (!hit) return "unavailable";
  const {exact, partial, review} = hit;
  if (exact < 0) return partial >= 0 ? "partial" : "missing";
  if (review >= 0) return partial >= 0 ? "both" : "context";
  return partial >= 0 ? "mixed" : "found";
}
// Return the physical line and Unicode code-point column, including after collapsed whitespace.
function position(raw, wanted) {
  let line = 1,
    column = 1,
    priorSpace = false,
    offset = 0;
  for (const ch of raw) {
    const space = fold.checked && /\s/u.test(ch);
    if (!space || !priorSpace) {
      if (offset === wanted) break;
      offset++;
    }
    if (ch === "\n") {
      line++;
      column = 1;
    } else column++;
    priorSpace = space;
  }
  return "line " + line + ", column " + column;
}
function shown(ch) {
  if (ch === undefined) return "∅ end";
  return { " ": "␣", "\n": "↵", "\t": "⇥" }[ch] || ch;
}
function excerpt(label, raw, chars, i, cls) {
  const row = document.createElement("div"),
    heading = document.createElement("strong"),
    m = document.createElement("mark");
  heading.textContent = label + " · " + position(raw, i);
  m.className = cls;
  m.textContent = shown(chars[i]);
  row.append(
    heading,
    document.createElement("br"),
    chars.slice(Math.max(0, i - 23), i).join(""),
    m,
    chars.slice(i + 1, i + 25).join(""),
  );
  return row;
}
function display(state, title, summary) {
  $("resultBadge").className = "badge " + (state === "PASS" ? "ok" : state === "NOT RUN" ? "neutral" : "bad");
  $("resultBadge").textContent = state;
  $("resultTitle").textContent = title;
  $("resultSummary").textContent = summary;
  $("copyResult").disabled = state === "NOT RUN";
  lastResult =
    state === "NOT RUN"
      ? ""
      : [state + " · " + title, summary, $("quoteStatus").hidden ? "" : $("quoteStatus").textContent]
          .filter(Boolean)
          .join("\n");
}
let copyRequest = 0;
let pendingRepair = null;
let undoEdit = null;

function resetRepair() {
  pendingRepair = undoEdit = null;
  $("repairPreview").hidden = $("repairDone").hidden = true;
  $("proposal").replaceChildren();
  $("insertLocation").textContent = "";
}
function unchanged(edit) {
  return edit && !fold.checked && source.value === edit.source &&
    draft.value === edit.draft && quote.value === edit.quote;
}
function proposeRepair(s, d, q) {
  const note = $("quoteStatus");
  if (fold.checked) {
    note.textContent += " Switch to exact text to look for a gap.";
    return;
  }
  if (quoteMatch(matchesIn(s, q)) !== "found") {
    note.textContent += " Check the wording against the original first.";
    return;
  }
  if (typeof findQuoteInsertion !== "function") return;
  const [hit] = findQuoteInsertion(d, q);
  // A blank or invisible edit cannot be reviewed from a highlight alone.
  if (!hit || !/[^\s\p{C}\p{M}]/u.test(hit.text) || /\p{Bidi_Control}/u.test(q)) {
    note.textContent += " No unique insertion found. Review the draft by hand.";
    return;
  }

  // The editor uses UTF-16 offsets. Locate the matching phrase at that offset
  // before previewing it, even when the draft contains unrelated edits.
  const start = d.indexOf(hit.before, Math.max(0, hit.at - hit.before.length));
  const offset = hit.at - start;
  if (start < 0 || offset > hit.before.length ||
      hit.before.slice(0, offset) + hit.text + hit.before.slice(offset) !== q) return;
  const mark = document.createElement("mark");
  mark.textContent = hit.text;
  $("proposal").replaceChildren(q.slice(0, offset), mark, q.slice(offset + hit.text.length));
  const where = position(d, Array.from(d.slice(0, hit.at)).length);
  $("insertLocation").textContent = "Draft, " + where + ". Only the highlighted text will be inserted.";
  pendingRepair = { source: s, draft: d, quote: q, at: hit.at, text: hit.text };
  $("repairPreview").hidden = false;
}
$("cancelRepair").onclick = () => {
  resetRepair();
  $("runAudit").focus();
};
$("applyRepair").onclick = () => {
  const edit = pendingRepair;
  if (!unchanged(edit)) return invalidate();
  draft.setRangeText(edit.text, edit.at, edit.at, "select");
  if (sample) {
    $("deleteHis").disabled = false;
    $("restoreHis").disabled = true;
  }
  count();
  check();
  undoEdit = { ...edit, draft: draft.value, before: edit.draft };
  $("repairDone").hidden = false;
  $("undoRepair").focus();
};
$("undoRepair").onclick = () => {
  const edit = undoEdit;
  if (!unchanged(edit)) return invalidate();
  draft.value = edit.before;
  if (sample) {
    $("deleteHis").disabled = true;
    $("restoreHis").disabled = false;
  }
  count();
  check();
  $("runAudit").focus();
};

function invalidate() {
  copyRequest++;
  resetRepair();
  $("diff").replaceChildren();
  $("quoteStatus").hidden = true;
  $("quoteStatus").textContent = "";
  display("NOT RUN", "Ready to compare", "Check both versions to locate the first change.");
  $("copyResult").textContent = "Copy result";
  $("toast").classList.remove("show");
}
function check() {
  invalidate();
  const s = source.value,
    d = draft.value;
  if (!s.trim() || !d.trim()) {
    const label = s.trim() ? "Draft" : "Original";
    display("BLOCKED", label + " is empty", "Enter text in both fields before comparing.");
    return;
  }
  const a = normalize(s),
    b = normalize(d),
    q = normalize(quote.value);
  const hit = q.trim() ? matchesIn(b, q, d) : null;
  const match = q.trim() ? quoteMatch(hit) : null;
  const showContext = () => {
    if (!hit) return;
    const at = hit.review >= 0 ? hit.review : hit.partial;
    if (at < 0) return;
    // The shared matcher uses UTF-16 offsets. Map the displayed text back to
    // code points and the physical line before whitespace folding.
    const left = Array.from(b.slice(0, at)), right = Array.from(b.slice(at + q.length));
    const row = document.createElement("div");
    const label = document.createElement("strong"), mark = document.createElement("mark");
    label.textContent = "Draft quote · " + position(d, left.length);
    mark.textContent = q;
    row.append(label, document.createElement("br"),
      left.length > 48 ? "…" : "", left.slice(-48).join(""), mark,
      right.slice(0, 36).join(""), right.length > 36 ? "…" : "");
    $("diff").append(row);
  };
  const rule = fold.checked ? "Whitespace runs count as one space." : "Spaces and punctuation count.";
  if (match) {
    const note = $("quoteStatus");
    note.hidden = false;
    note.classList.toggle("missing", !["found", "mixed"].includes(match));
    note.textContent = {
      found: "Required quote found in draft.",
      context: "Check for a longer word or a negative just before the quote.",
      both: "Check the word or negative next to the quote. Another match covers only part of a number.",
      unavailable: "Quote check unavailable. Reload both scripts or open the single-file edition.",
      missing: "Required quote missing from draft.",
      partial: "Every match touches a sign or more digits. Include the full number or more context.",
      mixed: "Quote found. Another match touches a sign or more digits. Check the intended occurrence.",
    }[match];
  }
  if (match === "missing") proposeRepair(s, d, q);
  if (a === b) {
    showContext();
    if (match === "context" || match === "both" || match === "unavailable")
      display("REVIEW", "Check the quote in context", "The full texts match. Read the sentence around your quote.");
    else if (match === "partial")
      display("REVIEW", "Check the full number", "The texts match. The quote may capture only part of a number.");
    else if (match === "missing")
      display("REVIEW", "Required quote missing", "Both versions match each other. " + rule);
    else
      display(
        "PASS",
        fold.checked ? "Match after whitespace normalization" : "Exact match",
        "The two versions match. " + rule,
      );
    return;
  }
  const left = Array.from(a),
    right = Array.from(b);
  let i = 0;
  while (i < left.length && i < right.length && left[i] === right[i]) i++;
  $("diff").replaceChildren(excerpt("Original", s, left, i, ""), excerpt("Draft", d, right, i, "found"));
  showContext();
  display(
    "REVIEW",
    "First difference found",
    "Original at " + position(s, i) + ". Draft at " + position(d, i) + ". " + rule,
  );
}
function personal(changedField) {
  if (sample) {
    // Keep a quote the user has just re-entered. Clear the fictional quote
    // only when the source or draft is the field that starts a new document.
    if (changedField !== quote && quote.value === QUOTE) quote.value = "";
  }
  sample = false;
  $("mode").textContent = "Your text";
  $("deleteHis").disabled = $("restoreHis").disabled = true;
  $("useOwn").hidden = true;
  $("loadSample").hidden = $("clearAll").hidden = false;
  invalidate();
  count();
}
function restoreSample() {
  if (!sample && fields.some((el) => el.value) && !confirm("Replace your text with the fictional sample?"))
    return;
  sample = true;
  source.value = draft.value = SAMPLE;
  quote.value = QUOTE;
  $("mode").textContent = "Fictional sample";
  $("deleteHis").disabled = false;
  $("restoreHis").disabled = true;
  $("useOwn").hidden = false;
  $("loadSample").hidden = $("clearAll").hidden = true;
  fold.checked = false;
  if ($("policy")) $("policy").textContent = "Exact text";
  count();
  check();
}
function clearAll() {
  if (!sample && fields.some((el) => el.value) && !confirm("Clear both versions, the quote and the result?"))
    return;
  for (const el of fields) el.value = "";
  fold.checked = false;
  if ($("policy")) $("policy").textContent = "Exact text";
  personal();
  source.focus();
}
$("useOwn").onclick = $("clearAll").onclick = clearAll;
$("loadSample").onclick = restoreSample;
if ($("reset")) $("reset").onclick = restoreSample;
$("clearSource").onclick = () => {
  source.value = "";
  personal();
  source.focus();
};
$("clearDraft").onclick = () => {
  draft.value = "";
  personal();
  draft.focus();
};
fields.forEach((el) => el.addEventListener("input", () => personal(el)));
$("deleteHis").onclick = () => {
  if (!sample) return;
  draft.value = SAMPLE.replace("his stone", "stone");
  $("deleteHis").disabled = true;
  $("restoreHis").disabled = false;
  count();
  check();
};
$("restoreHis").onclick = () => {
  if (sample) restoreSample();
};
$("runAudit").onclick = () => {
  check();
  if (innerWidth < 820) document.querySelector(".result").scrollIntoView({ block: "nearest" });
};
fold.onchange = () => {
  if ($("policy")) $("policy").textContent = fold.checked ? "Spaces folded" : "Exact text";
  if (lastResult) check();
};
$("copyResult").onclick = async () => {
  if (!lastResult) return;
  // A clipboard permission prompt can outlive the result that opened it.
  const request = ++copyRequest;
  const result = lastResult;
  $("diff").querySelector("textarea")?.remove();
  $("copyResult").textContent = "Copy result";
  try {
    await navigator.clipboard.writeText(result);
    if (request !== copyRequest) return;
    $("copyResult").textContent = "Copied";
  } catch {
    if (request !== copyRequest) return;
    const text = document.createElement("textarea");
    text.readOnly = true;
    text.value = result;
    text.setAttribute("aria-label", "Result to copy manually");
    $("diff").append(text);
    text.select();
  }
};
restoreSample();
