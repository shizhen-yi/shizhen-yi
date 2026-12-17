"use strict";
const $ = (id) => document.getElementById(id);
const translations = {
  gallery: "全部作品",
  intro: "一条笔记里改口了。请把原来的时间换掉，保留附件，只留一条提醒。",
  language: "English",
  "note-title": "随手记",
  sample: "星期一",
  source: "把初稿发给小林，",
  old: "明天上午",
  stop: "。",
  turn: "等等，改成",
  replacement: "周三下午",
  end: "。附件还是第三版。",
  due: "时间",
  file: "附件名",
  resetSchedule: "恢复原时间",
  more: "最后核对",
  test: "你会保留哪一份导出？",
  save: "保存变更记录 (.txt)",
  scope: "笔记和附件名均为虚构。练习不会读取或上传文件。",
  editor: "打开中文完整演示 →",
};
const english = Object.fromEntries(Object.keys(translations).map((k) => [k, $(k).textContent]));
const answers = [...document.querySelectorAll("[data-answer]")];
const labels = answers.map((x) => x.textContent);
const messages = {
  both: [
    "Two dates create two reminders for one delivery. Keep only the revised time.",
    "两条日期会重复提醒同一件事。只保留修改后的时间。",
  ],
  none: [
    "The time is correct, but the edit lost draft-v3.pdf. Keep the filename with the reminder.",
    "时间对了，附件名却丢了。要把 draft-v3.pdf 一起保留。",
  ],
  one: [
    "One reminder, Wednesday afternoon, with draft-v3.pdf. The earlier time is gone.",
    "提醒只剩一条。周三下午发稿，附件名仍是 draft-v3.pdf。",
  ],
};
let changed = false,
  selected = "",
  zh = new URLSearchParams(location.search).get("lang") === "zh";
const t = (en, cn) => (zh ? cn : en);
function render() {
  document.documentElement.lang = t("en", "zh-CN");
  for (const [key, value] of Object.entries(zh ? translations : english)) $(key).textContent = value;
  $("language").lang = t("zh-CN", "en");
  $("title").firstChild.textContent = t("Lin needs the draft", "初稿改到");
  $("title").querySelector("em").textContent = t("on Wednesday.", "周三发给小林。");
  $("gallery").href = document.querySelector(".brand").href = t("../en/", "../");
  const links = document.querySelectorAll(".feed");
  for (const a of links) a.href = "../feedback/?project=P01" + t("&lang=en", "");
  links[0].textContent = t("Feedback", "反馈");
  links[1].textContent = t("What did you check first? ↗", "你先核对了哪一项？ ↗");
  document.body.classList.toggle("changed", changed);
  $("newWhen").textContent = changed ? $("replacement").textContent : t("Tomorrow morning", "明天上午");
  $("stamp").hidden = !changed;
  $("stamp").textContent = t("File unchanged", "附件未变");
  $("reschedule").textContent = changed
    ? t("✓ Wednesday applied", "✓ 已改为周三下午")
    : t("Apply Wednesday", "改到周三下午");
  $("resetSchedule").disabled = !changed;
  $("reschedule").disabled = changed;
  $("scheduleStatus").textContent = changed
    ? t("One reminder updated. The filename stayed the same.", "已更新一条提醒，文件名保持不变。")
    : t("The reminder still uses the first date.", "提醒里还是最初的时间。");
  $("compareText").hidden = !changed;
  $("compareText").textContent = changed
    ? t("Tomorrow morning → Wednesday afternoon · draft-v3.pdf", "明天上午 → 周三下午 · draft-v3.pdf")
    : "";
  $("review").hidden = !changed;
  $("review").classList.toggle("correct", selected === "one");
  answers.forEach((button, i) => {
    button.textContent = t(
      labels[i],
      ["两条日期，一个附件", "周三下午，带第三版附件", "周三下午，不含附件"][i],
    );
    button.setAttribute("aria-pressed", String(selected === button.dataset.answer));
  });
  $("save").disabled = selected !== "one";
  $("explanation").textContent = selected ? messages[selected][Number(zh)] : "";
}
function revise(next) {
  changed = next;
  selected = "";
  render();
  const focus = next ? $("resetSchedule") : $("reschedule");
  focus.focus({ preventScroll: true });
  if (next && $("review").getBoundingClientRect().top > innerHeight - 145) {
    $("newWhen").scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
}
$("reschedule").onclick = () => revise(true);
$("resetSchedule").onclick = () => revise(false);
$("language").onclick = () => {
  zh = !zh;
  render();
};
answers.forEach(
  (b) =>
    (b.onclick = () => {
      selected = b.dataset.answer;
      render();
    }),
);
$("save").onclick = () => {
  if (!changed || selected !== "one") return;
  const body = [
    t("Zhiji / Fictional exercise", "智记 / 虚构练习"),
    $("compareText").textContent,
    $("explanation").textContent,
    t("Filename only. No PDF or calendar entry was created.", "仅记录附件名。未创建 PDF 或日历事项。"),
  ].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  a.download = "zhiji-change.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
};
render();
