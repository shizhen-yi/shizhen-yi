"use strict";
const controls = document.querySelectorAll(".choice button");
const zh = document.documentElement.lang.startsWith("zh");
const recordFor = (path) => zh ?
  `手册审查记录 · PACK-R1
本地草稿 · 未签发

已核对的材料
- 手册草稿与标准表均标为标配电源适配器。
- 装箱单第 2 页写着 “A power adapter is sold separately.”，即电源适配器需要另购。

送印判断
${path === "evidence" ? "先核对原文。装箱单与两份材料冲突。" : "选择了送去印刷。装箱单的原文不支持放行。"}暂缓送印。

下一步
请包装负责人确认随箱物品，更新相关资料，再次核对。

仅用于虚构的 Luma Dock 案例，范围限于上述三份材料。` :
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
      s.textContent = zh ? "已复制到本机剪贴板。" : "Copied locally.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("review-record"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      s.textContent = zh ? "已选中记录，请手动复制。" : "Record selected. Copy it manually.";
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
    document.getElementById("review-status").textContent = zh ? "已请求下载。" : "Download requested.";
  });

// file: links can navigate instead of downloading across local file origins.
if (location.protocol === "file:" && document.querySelector("a[download]")) {
  const local = document.querySelector("a[download]");
  local.removeAttribute("download");
  local.id = "offline";
  local.textContent = document.documentElement.lang === "en" ? "Open offline file →" : "打开离线版 →";
}
