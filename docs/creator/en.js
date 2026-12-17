const article = document.querySelector("#article");
article.textContent = article.textContent.trim().replace(/\s+/g, " ").replaceAll("\\n", "\n");
const del = document.querySelector("#deleteHis"),
  restore = document.querySelector("#restoreHis"),
  status = document.querySelector("#articleStatus"),
  result = document.querySelector("#quoteResult"),
  message = document.querySelector("#auditMessage");
const marker = document.querySelector(".rule .dot");
const source = document.querySelector(".quote").textContent.trim().replace(/\s+/g, " ");
del.onclick = () => {
  if (!article.textContent.includes(source)) return;
  article.textContent = article.textContent.replace("his stone", "stone");
  article.classList.add("changed");
  marker.textContent = "?";
  del.disabled = true;
  restore.disabled = false;
  status.textContent = "Local edit made: one possessive word was removed.";
  status.className = "status bad";
  result.textContent = "Not checked yet · run the audit";
  message.innerHTML =
    "<b>Now run the audit.</b> The quote is no longer exact, even though the story still reads smoothly.";
};
restore.onclick = () => {
  article.textContent = article.textContent.replace("stone to cross", "his stone to cross");
  article.classList.remove("changed");
  marker.textContent = "✓";
  del.disabled = false;
  restore.disabled = true;
  status.textContent = "Restored at the original sentence. The exact quote is back.";
  status.className = "status";
  result.textContent = "Exact phrase present";
  message.innerHTML = "<b>Proof restored.</b> The original sentence is present again.";
};
document.querySelector("#runAudit").onclick = () => {
  if (!article.textContent.includes(source)) {
    marker.textContent = "×";
    result.textContent = "Missing · “his” is absent from the article";
    status.textContent = "Audit failed: restore the exact quote before publishing.";
    status.className = "status bad";
    message.innerHTML =
      "<b>Flag raised:</b> the required quote is missing one word. Use “Restore exact words” to repair it.";
  } else {
    result.textContent = "Exact phrase present";
    status.textContent = "Audit passed: the original quote is intact.";
    status.className = "status";
    message.innerHTML = "<b>Ready for a human decision.</b> The quote matches the source again.";
  }
};
