"use strict";
const zh = document.documentElement.lang === "zh-CN";
const label = (en, cn) => zh ? cn : en;
const language = document.getElementById("language");
const sibling = language.getAttribute("href");
const sections = Array.from(document.querySelectorAll("section[data-answer]"));
function keepTarget() {
  const section = sections.find(s => "#" + s.id === location.hash);
  const id = section?.id || (["#checklist", "#run", "#sku-review"].includes(location.hash) ? location.hash.slice(1) : "");
  language.setAttribute("href", sibling + (id ? "#" + id : ""));
}
window.addEventListener("hashchange", keepTarget);
keepTarget();
for (const section of sections) {
  const choices = section.querySelectorAll("button.option");
  const key = section.querySelector(".key");
  const result = section.querySelector(".result");
  for (const option of choices) {
    option.disabled = false;
    option.addEventListener("click", () => {
      for (const button of choices) {
        button.setAttribute("aria-pressed", String(button === option));
      }
      const right = option.dataset.letter === section.dataset.answer;
      result.textContent = right ? label("Supported by this record.", "这句有依据。") :
        label("One claim goes too far. Check the edit below.", "有一处超出了证据范围，请看下方解析。");
      result.classList.toggle("wrong", !right);
      key.open = true;
      if (location.protocol !== "file:" && location.hash !== "#" + section.id) {
        history.replaceState(null, "", "#" + section.id);
      }
      language.href = sibling + "#" + section.id;
    });
  }
}
function enableCopy(prefix) {
  const copy = document.getElementById(prefix + "copy");
  const prompt = document.getElementById(prefix + "prompt");
  const status = document.getElementById(prefix + "copied");
  if (!copy || !prompt || !status) return;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      status.textContent = label("Prompt copied.", "提示词已复制。");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = label("Text selected. Use your device’s Copy command.", "内容已选中，请使用系统复制功能。");
    }
  });
}
enableCopy("");
enableCopy("sku-");
const printButton = document.getElementById("print");
printButton.hidden = false;
printButton.addEventListener("click", () => window.print());
let folded;
window.addEventListener("beforeprint", () => {
  if (folded) return;
  folded = Array.from(document.querySelectorAll("details.key")).filter(key => !key.open);
  for (const key of folded) key.open = true;
});
window.addEventListener("afterprint", () => {
  for (const key of folded || []) key.open = false;
  folded = null;
});
