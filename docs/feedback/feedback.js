(() => {
  "use strict";
  const projects = {
    "agent-handoff-check": ["Agent Handoff Check", "agent-handoff-check"],
    "skillpack": ["Skillpack", "skillpack"],
    "evidence-skills": ["Evidence Skills", "evidence-skills"],
    "before-you-act": ["Before You Act", "before-you-act"],
    "scope-memory": ["Scope Memory", "scope-memory"],
    "agent-field-checks": ["Agent Field Checks", "agent-field-checks"],
    P01: ["Zhiji / 智记", "zhiji-public"],
    P02: ["AI PM Skill / AI PM 产品总监", "ai-pm-skill"],
    P03: ["Creator / 公众号 Creator", "wechat-official-account-creator"],
    "P04+P05": ["Manual Studio", "manual-studio"],
    P07: ["Batch Proof", "batch-proof"],
    P08: ["Signal Cube", "signal-cube"],
    P09: ["Paper Receipts / 纸上见", "paper-receipts"],
    P16: ["FrameLog / 帧笺", "framelog"],
  };
  // Shortcuts describe tasks only. The visitor supplies the outcome.
  const examples = {
    "agent-handoff-check": [["Review an interrupted task", "复核中断的任务"], ["Trace a circular reference", "追踪循环引用"], ["Compare two exports", "核对两次导出"]],
    "skillpack": [["Verify a fresh install", "核对首次安装"], ["Check the upgraded label", "检查升级后的展签"], ["Restore the previous label", "回退到原展签"]],
    "evidence-skills": [["Check the growth baseline", "核对增长基数"], ["Check an interview claim", "核对面试陈述"], ["Check a qualification in an edit", "核对改稿中的限定条件"], ["Check currency labels before adding rows", "汇总前核对币种"], ["Read the full turn behind a quote", "回读引语所在的完整发言"], ["Distinguish a plan from a release", "区分上线计划和实际成果"], ["Check a damaged sales amount", "核对格式异常的销售额"], ["Spot a tenfold change in an edited fee", "核对改稿中相差十倍的费率"], ["Check for swapped currencies", "核对订金和尾款的币种"]],
    "before-you-act": [["Check source visibility", "核对来源可见范围"], ["Identify the meeting owner", "核对会议责任人"], ["Compare two sets of meeting owners", "对比两次会议责任人预测"]],
    "scope-memory": [["Try a one-time exception", "试一次临时例外"], ["Try a lasting preference", "试一项长期偏好"], ["Check 16 preference decisions", "核对 16 条偏好决策"]],
    "agent-field-checks": [["Check a restored workspace", "核验恢复工作区"], ["Review a product claim", "核对商品卖点"], ["Check credits after a shot change", "换镜后核对署名"], ["Review a trial decision", "复核创意去留"], ["Replay a simulated press", "回放模拟按压"], ["Edit three product titles", "核对三条商品标题"]],
    "P04+P05": [
      ["Check the packing list", "核对装箱单"],
      ["Export a review record", "导出审查记录"],
      ["Check which part a value describes", "核对数值对应的部件"],
    ],
    P01: [
      ["Change the date", "修改日期"],
      ["Check the attachment", "核对附件"],
    ],
    P02: [
      ["Review a pilot", "评估试点"],
      ["Write a decision memo", "写决策备忘"],
      ["Check the review budget", "核对复校费用上限"],
      ["Compare two product decisions", "对照产品决策案例"],
      ["Review a release draft", "核对发布稿"],
    ],
    P03: [
      ["Check a quote", "核对原话"],
      ["Find the changed word", "找出改动的词"],
    ],
    P07: [
      ["Check batch receipts", "核对批处理回执"],
      ["Prepare IDs for a new batch", "为新批次准备独立编号"],
      ["Four requests", "四条请求"],
      ["Invoice and refund", "发票与退款"],
      ["Two HTTP 200s", "两条 HTTP 200 回执"],
      ["Duplicate receipt", "重复回执"],
      ["Find the wrong year", "查出错误年份"],
      ["Retry one label", "重试一张展签"],
      ["Chat vs. scoring requests", "聊天与评分请求切换"],
    ],
    P08: [
      ["Compare two frames", "对比两帧"],
      ["Replay a signal", "回放信号"],
    ],
    P09: [
      ["Check a receipt", "查看回执"],
      ["Resume the queue", "恢复队列"],
      ["Compare two desks", "对照两个工位"],
    ],
    P16: [
      ["Find the new shot", "定位替换镜头"],
      ["Check the credits", "核对署名"],
    ],
  };
  const trialTasks = {
    "P04+P05": ["packing", "record", "subject"],
    P09: ["check", "resume", "race"],
    P16: ["shot", "credits"],
    P07: ["receipts", "prepare", "errors", "prepared", "finish", "duplicate", "year", "retry", "scores"],
    P08: ["pair", "replay"],
    P02: ["pilot", "memo", "budget", "field-test", "sign-off"],
    "agent-handoff-check": ["handoff", "trace", "copy"],
    "skillpack": ["install", "upgrade", "rollback"],
    "evidence-skills": ["report", "interview", "edit", "total", "quote", "may", "amount", "decimal", "currency"],
    "before-you-act": ["scope", "meeting", "compare"],
    "scope-memory": ["once", "set", "intent"],
    "agent-field-checks": ["restore-drill", "claim-match", "cut-credits", "idea-gate", "signal-panel", "copy-review"],
  };
  const c = {
    en: {
      optional: "Add a detail or tell us if you’d return (optional)",
      back: "Back to gallery",
      eyebrow: "FEEDBACK · LOCAL DRAFT",
      title: "How did it go?",
      lede: "Pick a task and an outcome. No typing needed. Preview locally, then copy the note or sign in to GitHub to post publicly.",
      about: "THE NOTE IS ABOUT",
      project: "Project",
      change: "Change",
      question: "What were you trying to do?",
      result: "In one sentence, what did you do and what happened?",
      statusLegend: "HOW FAR DID YOU GET?",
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
      required: "Pick a task, choose an outcome or add a note, and check the privacy box.",
      copied: "Copied to clipboard.",
      copyManual: "Clipboard unavailable—copy the preview manually.",
      open: "Opening an unsubmitted draft. Review it before deciding whether to publish.",
      status: ["Completed", "Got stuck", "Not started"],
      reuse: ["Yes", "Maybe", "No"],
    },
    zh: {
      optional: "补充细节和复用意愿（选填）",
      back: "返回作品索引",
      eyebrow: "产品反馈 · 本地草稿",
      title: "试得怎么样？",
      lede: "选一项任务和结果就能生成本地草稿，无需打字。可以复制，也可以登录 GitHub 后自行公开发布。",
      about: "这条记录关于",
      project: "作品",
      change: "切换",
      question: "你想完成的简短任务是什么？",
      result: "用一句话写下你做了什么、结果如何？",
      statusLegend: "试到哪一步了？",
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
      required: "请选作品、填任务，选择进度或补充结果，再确认隐私选项。",
      copied: "已复制到剪贴板。",
      resultPh: "我试了……，结果……",

      copyManual: "剪贴板不可用，请手动复制预览。",
      open: "即将打开未提交草稿，请复核后再决定是否公开。",
      status: ["已完成", "卡住了", "未开始"],
      reuse: ["愿意", "可能", "暂时不会"],
    },
  };
  const q = new URLSearchParams(location.search);
  let lang = q.get("lang") === "en" ? "en" : "zh",
    selected = Object.hasOwn(projects, q.get("project")) ? q.get("project") : "";
  // Resolve only known public demo IDs. Never paste arbitrary query text into a draft.
  const incoming = q.get("task");
  const ids = trialTasks[selected] || [];
  const example = selected === "agent-handoff-check" && /^T(0[1-9]|1[0-9]|2[0-4])$/.test(incoming) ? incoming : "";
  const initial = ids.indexOf(example ? "handoff" : incoming);
  let context = initial >= 0 ? example || ids[initial] : "";
  if (selected === "agent-field-checks" && context && context !== "copy-review" && ["demo","ready","other"].includes(q.get("mode"))) context += " / " + q.get("mode") + ".json";
  if (selected === "P02" && context === "field-test" && /^0[1-8]$/.test(q.get("case"))) context += " / " + q.get("case");
  const choices = () => examples[selected] || [];
  const $ = (id) => document.getElementById(id),
    tr = () => c[lang];
  function text() {
    document.querySelector(".back").href = lang === "en" ? "../en/" : "../";
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = tr()[e.dataset.i18n]));
    $("lang").textContent = lang === "en" ? "中文" : "EN";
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
  function suggest() {
    const area = $("suggestions");
    $("task").placeholder = lang === "en" ? "Choose below or type your own" : "可选下方任务或自行填写";
    area.setAttribute("aria-label", lang === "en" ? "Suggested tasks" : "可选任务");
    area.replaceChildren(
      ...choices().map((labels) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = labels[lang === "en" ? 0 : 1];
        b.addEventListener("click", () => {
          const task = $("task");
          if (task.value.trim() && !choices().flat().includes(task.value)) {
            if (!confirm(lang === "en" ? "Replace the task you wrote?" : "替换已填写的任务？")) return;
          }
          if (labels !== choices()[initial]) context = "";
          task.value = b.textContent;
          task.setCustomValidity("");
          $("publicOnly").checked = false;
          reset();
          $("status-chips").querySelector("input").focus({ preventScroll: true });
        });
        return b;
      }),
    );
    // Keep the outcome controls close to the prefilled task on narrow screens.
    if (selected === "P07") {
      const more = document.createElement("details");
      const summary = document.createElement("summary");
      more.className = "batch-tasks";
      summary.textContent = context
        ? (lang === "en" ? "Choose a different task" : "选择其他任务")
        : (lang === "en" ? "Choose a sample" : "选择示例任务");
      const tasks = document.createElement("div");
      tasks.append(...Array.from(area.children).filter((_, i) =>
        context || !["receipts", "prepare"].includes(trialTasks.P07[i])
      ));
      more.append(summary, tasks);
      area.append(more);
    }
  }
  function render() {
    suggest();
    const signals = [chosen("status"), chosen("reuse")];
    text();
    $("project-name").textContent = selected ? projects[selected][0] : (lang === "en" ? "Choose a project" : "请选择作品");
    if (!selected) $("project-picker").hidden = false;
    $("project-value").value = selected;
    $("project").replaceChildren(
      ...Object.entries(projects).map(([id, p]) => radio("project-choice", id, p[0], id === selected)),
    );
    $("status-chips").replaceChildren(
      ...tr().status.map((x, i) => radio("status", String(i), x, signals[0] === String(i))),
    );
    $("reuse-chips").replaceChildren(
      ...tr().reuse.map((x, i) => radio("reuse", String(i), x, signals[1] === String(i))),
    );
  }
  function value(id) {
    return $(id).value.trim();
  }
  function chosen(name) {
    return document.querySelector('input[name="' + name + '"]:checked')?.value || "";
  }
  // Ignore pending clipboard callbacks after edits, new drafts or a later copy.
  let copyAttempt = 0;
  function reset() {
    copyAttempt++;
    $("preview").hidden = true;
    $("draft").textContent = "";
    $("status").textContent = "";
    $("copy-result").textContent = "";
  }
  function makeDraft() {
    let p = projects[selected],
      s = chosen("status"),
      r = chosen("reuse");
    const note = value("result");
    let body =
      lang === "en"
        ? `## Public field note\n\n- Project: ${p[0]} (${selected})\n- Task: ${value("task")}${note ? `\n- What happened: ${note}` : ""}${s ? `\n- Signal: ${tr().status[s]}` : ""}${r ? `\n- Try again: ${tr().reuse[r]}` : ""}\n\n`
        : `## 公开现场笔记\n\n- 作品：${p[0]}（${selected}）\n- 任务：${value("task")}${note ? `\n- 操作与结果：${note}` : ""}${s ? `\n- 状态：${tr().status[s]}` : ""}${r ? `\n- 再次试用：${tr().reuse[r]}` : ""}\n\n`;
    if (context) body += (lang === "en" ? "- Example: " : "- 示例：") + context + "\n";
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
    const wasSuggested = choices().flat().includes(value("task"));
    const fields = $("feedback-form").elements;
    if (
      (value("result") || (!wasSuggested && value("task")) || chosen("status") || chosen("reuse")) &&
      !confirm(
        lang === "en"
          ? "Start a new note? This will clear your current answers."
          : "换作品会清空当前回答，继续吗？",
      )
    ) {
      fields["project-choice"].value = selected;
      return;
    }
    selected = e.target.value;
    context = "";
    $("result").value = "";
    for (const radio of document.querySelectorAll(".chips input")) radio.checked = false;
    $("task").setCustomValidity("");
    $("task").value = "";
    $("publicOnly").checked = false;
    suggest();
    $("project-name").textContent = projects[selected][0];
    $("project-value").value = selected;
    $("project-picker").hidden = true;
    $("change-project").focus();
    reset();
  };
  $("feedback-form").addEventListener("input", (e) => {
    if (e.target.name === "project-choice") return;
    if (["status", "reuse"].includes(e.target.name)) $("publicOnly").checked = false;
    if (e.target.id === "task") context = "";
    if (["task", "result"].includes(e.target.id)) {
      $("publicOnly").checked = false;
      e.target.setCustomValidity("");
    }
    reset();
  });
  $("feedback-form").addEventListener("change", (e) => {
    if (e.target.name !== "project-choice") reset();
  });
  $("lang").onclick = () => {
    const picked = choices().find((labels) => labels.includes(value("task")));
    $("publicOnly").checked = false;
    lang = lang === "en" ? "zh" : "en";
    if (picked) $("task").value = picked[lang === "en" ? 0 : 1];
    reset();
    render();
  };
  $("feedback-form").onsubmit = (e) => {
    e.preventDefault();
    if (!selected) {
      $("project-picker").hidden = false;
      $("status").textContent = lang === "en" ? "Choose a project first." : "请先选择作品。";
      $("project").querySelector("input")?.focus();
      return;
    }
    $("task").setCustomValidity(value("task") ? "" : tr().required);
    if (!chosen("status") && !value("result")) {
      $("status").textContent = tr().required;
      $("status-chips").querySelector("input").focus();
      return;
    }
    if (!e.target.checkValidity()) {
      $("status").textContent = tr().required;
      e.target.reportValidity();
      return;
    }
    copyAttempt++;
    $("copy-result").textContent = "";
    let d = makeDraft();
    $("draft").textContent = d.body;
    $("preview").hidden = false;
    $("preview").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  };
  $("copy").onclick = async () => {
    const attempt = ++copyAttempt;
    $("copy-result").textContent = "";
    try {
      await navigator.clipboard.writeText($("draft").textContent);
      if (attempt !== copyAttempt) return;
      $("copy-result").textContent = tr().copied;
    } catch {
      if (attempt !== copyAttempt) return;
      const r = document.createRange();
      r.selectNodeContents($("draft"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(r);
      $("copy-result").textContent = tr().copyManual;
    }
  };
  $("github").onclick = () => {
    if (!$("preview").hidden && $("publicOnly").checked && $("draft").textContent === makeDraft().body) {
      if (
        !confirm(
          lang === "en"
            ? "Open an unsubmitted GitHub draft for your review?"
            : "打开未提交的 GitHub 草稿供你复核？",
        )
      )
        return;
      $("copy-result").textContent = tr().open;
      window.open(makeDraft().url, "_blank", "noopener,noreferrer");
    }
  };
  render();
  if (initial >= 0) $("task").value = choices()[initial][lang === "en" ? 0 : 1];
})();
