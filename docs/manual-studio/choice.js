"use strict";
const controls = document.querySelectorAll(".choice button");
const recordFor = (path) =>
  `MANUAL STUDIO / REVIEW RECORD · PACK-R1\nLOCAL REVIEW · NO SIGNATURE\n\nMaterial checked\n- Manual draft · Box Contents · “Power adapter included”\n- Spec sheet · Box Contents · “Power adapter included”\n- Packing list · page 2 · “A power adapter is sold separately.”\n\nClaim under review\nPower adapter included.\n\nConflict\nThe draft and spec sheet agree with each other, but the cited source contradicts both.\n\nDecision\n${path === "evidence" ? "Evidence-first review. Hold for confirmation from the packaging owner." : "Send to print selected. Stop the release and reconcile the packing list first."}\n\nLimitations\nFictional Luma Dock exercise. Only the three records above were compared.\n\nNext step\nAsk the packaging owner which items ship. Update the affected records and repeat the check.\n`;
for (const b of controls)
  b.addEventListener("click", () => {
    for (const el of controls) el.setAttribute("aria-pressed", String(el === b));
    const result = document.getElementById("answer");
    result.hidden = false;
    document.getElementById("feedback").textContent = b.dataset.response;
    const review = document.getElementById("review");
    if (review) {
      review.hidden = false;
      document.getElementById("review-record").textContent = recordFor(b.dataset.path || "direct");
    }
    const status = document.getElementById("review-status");
    if (status) status.textContent = "";
    if (result.getBoundingClientRect().bottom > innerHeight) result.scrollIntoView({ block: "start" });
  });
const copyReview = document.getElementById("copy-review");
if (copyReview)
  copyReview.addEventListener("click", async () => {
    const s = document.getElementById("review-status");
    try {
      await navigator.clipboard.writeText(document.getElementById("review-record").textContent);
      s.textContent = "Copied locally.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("review-record"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      s.textContent = "Record selected. Copy it manually.";
    }
  });
const downloadReview = document.getElementById("download-review");
if (downloadReview)
  downloadReview.addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = "manual-studio-review.txt";
    a.href = URL.createObjectURL(
      new Blob([document.getElementById("review-record").textContent], { type: "text/plain" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    document.getElementById("review-status").textContent = "Download requested.";
  });

// file: links can navigate instead of downloading across local file origins.
if (location.protocol === "file:" && document.querySelector("a[download]")) {
  const local = document.querySelector("a[download]");
  local.removeAttribute("download");
  local.id = "offline";
  local.textContent = document.documentElement.lang === "en" ? "Open offline file →" : "打开离线版 →";
}
