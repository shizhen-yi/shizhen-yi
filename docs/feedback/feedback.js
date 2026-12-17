(() => {
  "use strict";
  const projects = {
    P01: ["Zhiji / 智记", "zhiji-public"],
    P02: ["AI PM Skill / AI PM 产品总监", "ai-pm-skill"],
    P03: ["Creator / 公众号 Creator", "wechat-official-account-creator"],
    "P04+P05": ["Manual Studio", "manual-studio"],
    P07: ["Batch Proof", "batch-proof"],
    P08: ["Signal Cube", "signal-cube"],
    P09: ["Paper Receipts / 纸上见", "paper-receipts"],
    P16: ["FrameLog / 帧笺", "framelog"],
  };
  const c = {
    en: {
      back: "Back to gallery",
      eyebrow: "FEEDBACK · LOCAL DRAFT",
      title: "Where did you hesitate?",
      lede: "Draft a note in your browser. Copy it or sign in to GitHub to post publicly under your account.",
      about: "THE NOTE IS ABOUT",
      project: "Project",
      change: "Change",
      question: "What were you trying to do?",
      result: "In one sentence, what did you do and what happened?",
      statusLegend: "OPTIONAL SIGNAL",
      reuseLegend: "WOULD YOU TRY IT AGAIN?",
      privacyTitle: "Leave out private details.",
      privacy:
        "Never paste names, emails, private links, client material, meeting text, keys, tokens, or anything confidential. Details are optional.",
      confirm: "I checked this note for private information before sharing.",
      make: "Make a local preview →",
      preview: "LOCAL PREVIEW",
      copy: "Copy note",
      github: "Open GitHub draft",
      githubNote: "After confirmation the text is sent to GitHub as a draft. Review it there before posting.",
      owner: "Maintainer: shizhen-yi",
      taskPh: "e.g. check whether the adapter is included",
      resultPh: "I opened… then…",
      required: "Choose a project, write the task and result, then confirm the privacy check.",
      copied: "Copied to clipboard.",
      copyManual: "Clipboard unavailable—copy the preview manually.",
      open: "Opening an unsubmitted draft. Review it before deciding whether to publish.",
      status: ["Completed", "Got stuck", "Not started"],
      reuse: ["Yes", "Maybe", "No"],
    },
    zh: {
      back: "返回作品索引",
      eyebrow: "产品反馈 · 本地草稿",
      title: "哪一步让你犹豫了？",
      lede: "草稿在本机生成。你可以复制，也可以登录 GitHub，用自己的账号公开发布。",
      about: "这条记录关于",
      project: "作品",
      change: "切换",
      question: "你想完成的简短任务是什么？",
      result: "用一句话写下你做了什么、结果如何？",
      statusLegend: "可选：当前状态",
      reuseLegend: "愿意再次试用吗？",
      privacyTitle: "只写公开、去身份化内容。",
      privacy: "不要粘贴姓名、邮箱、私密链接、客户资料、会议原文、密钥、令牌或任何机密。细节可不填。",
      confirm: "我已检查这段记录，不含私人信息，再决定是否分享。",
      make: "生成本地预览 →",
      preview: "本地预览",
      copy: "复制记录",
      github: "确认后打开 GitHub 草稿",
      githubNote: "不会自动打开。只有明确确认后才会打开 GitHub；请在那里复核未提交的草稿。",
      owner: "维护者：shizhen-yi",
      taskPh: "例如：确认适配器是否包含在内",
      resultPh: "我打开了……然后……",
      required: "请选择作品，填写任务和结果，并确认隐私检查。",
      copied: "已复制到剪贴板。",
      copyManual: "剪贴板不可用，请手动复制预览。",
      open: "即将打开未提交草稿，请复核后再决定是否公开。",
      status: ["已完成", "卡住了", "未开始"],
      reuse: ["愿意", "可能", "暂时不会"],
    },
  };
  const q = new URLSearchParams(location.search);
  let lang = q.get("lang") === "en" ? "en" : "zh",
    selected = Object.hasOwn(projects, q.get("project")) ? q.get("project") : "P04+P05";
  const $ = (id) => document.getElementById(id),
    tr = () => c[lang];
  function text() {
    document.querySelector(".back").href = lang === "en" ? "../en/" : "../";
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = tr()[e.dataset.i18n]));
    $("lang").textContent = lang === "en" ? "中文" : "EN";
    $("task").placeholder = tr().taskPh;
    $("result").placeholder = tr().resultPh;
  }
  function radio(group, value, title, checked = false) {
    let l = document.createElement("label"),
      i = document.createElement("input");
    i.type = "radio";
    i.name = group;
    i.value = value;
    i.checked = checked;
    l.append(i, document.createTextNode(title));
    return l;
  }
  function render() {
    text();
    $("project-name").textContent = projects[selected][0];
    $("project-value").value = selected;
    $("project").replaceChildren(
      ...Object.entries(projects).map(([id, p]) => radio("project-choice", id, p[0], id === selected)),
    );
    $("status-chips").replaceChildren(...tr().status.map((x, i) => radio("status", String(i), x)));
    $("reuse-chips").replaceChildren(...tr().reuse.map((x, i) => radio("reuse", String(i), x)));
  }
  function value(id) {
    return $(id).value.trim();
  }
  function chosen(name) {
    return document.querySelector('input[name="' + name + '"]:checked')?.value || "";
  }
  function reset() {
    $("preview").hidden = true;
    $("draft").textContent = "";
    $("status").textContent = "";
    delete $("github").dataset.confirmed;
  }
  function makeDraft() {
    let p = projects[selected],
      s = chosen("status"),
      r = chosen("reuse");
    let body =
      lang === "en"
        ? `## Public field note\n\n- Project: ${p[0]} (${selected})\n- Task: ${value("task")}\n- What I did and what happened: ${value("result")}${s ? `\n- Signal: ${tr().status[s]}` : ""}${r ? `\n- Try again: ${tr().reuse[r]}` : ""}\n\n`
        : `## 公开现场笔记\n\n- 作品：${p[0]}（${selected}）\n- 任务：${value("task")}\n- 操作与结果：${value("result")}${s ? `\n- 状态：${tr().status[s]}` : ""}${r ? `\n- 再次试用：${tr().reuse[r]}` : ""}\n\n`;
    let title = lang === "en" ? `[Feedback] ${p[0]}` : `【使用反馈】${p[0]}`;
    return {
      body,
      title,
      url: `https://github.com/shizhen-yi/${p[1]}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`,
    };
  }
  $("change-project").onclick = () => {
    $("project-picker").hidden = !$("project-picker").hidden;
    if (!$("project-picker").hidden) $("project").querySelector("input")?.focus();
  };
  $("project").onchange = (e) => {
    selected = e.target.value;
    $("project-name").textContent = projects[selected][0];
    $("project-value").value = selected;
    $("project-picker").hidden = true;
    reset();
  };
  $("feedback-form").addEventListener("input", reset);
  $("feedback-form").addEventListener("change", (e) => {
    if (e.target.name !== "project-choice") reset();
  });
  $("lang").onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    reset();
    render();
  };
  $("feedback-form").onsubmit = (e) => {
    e.preventDefault();
    for (const id of ["task", "result"]) $(id).setCustomValidity(value(id) ? "" : tr().required);
    if (!e.target.checkValidity()) {
      $("status").textContent = tr().required;
      e.target.reportValidity();
      return;
    }
    let d = makeDraft();
    $("draft").textContent = d.body;
    $("preview").hidden = false;
    $("preview").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("draft").textContent);
      $("status").textContent = tr().copied;
    } catch {
      $("status").textContent = tr().copyManual;
    }
  };
  $("github").onclick = () => {
    if (!$("preview").hidden) {
      if (
        !confirm(
          lang === "en"
            ? "Open an unsubmitted GitHub draft for your review?"
            : "打开未提交的 GitHub 草稿供你复核？",
        )
      )
        return;
      $("github").dataset.confirmed = "yes";
      $("status").textContent = tr().open;
      window.open(makeDraft().url, "_blank", "noopener,noreferrer");
    }
  };
  render();
})();
