(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const zh = new URLSearchParams(location.search).get("lang") === "zh";
  const t = (en, cn) => (zh ? cn : en);
  const pairs = window.OWNER_PAIRS?.[t("en", "zh")] || [];
  const dataset =
    "https://huggingface.co/datasets/zackshizhenyi/meeting-owner-pairs";
  const github = "https://github.com/shizhen-yi/before-you-act";
  const label = (value) => (value === null ? t("Unassigned", "待定") : value);
  const two = (n) => String(n).padStart(2, "0");
  const side = (i) => t("Transcript ", "记录 ") + ["A", "B"][i];
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const selections = pairs.map(() => [undefined, undefined]);
  const checked = pairs.map(() => false);
  let index = 0;

  function header() {
    document.documentElement.lang = t("en", "zh-CN");
    document.title =
      t("Meeting Owner Pairs", "会议责任归属练习") + " · Before You Act";
    $("localeLink").href = "pairs.html?lang=" + t("zh", "en");
    $("localeLink").textContent = t("中文", "English");
    $("localeLink").lang = t("zh-CN", "en");
    $("backLink").href = "./?lang=" + t("en", "zh") + "#meeting";
    $("backLink").textContent = t("← Before You Act", "← 返回原题");
    $("topData").textContent = t("Dataset ↗", "数据集 ↗");
    $("topData").href = dataset;
    $("mast").textContent = t("MEETING OWNER PAIRS", "会议责任归属");
    $("eyebrow").textContent = t("FICTIONAL MEETINGS", "虚构会议");
    $("pageTitle").textContent = t("Who took the task?", "谁接下了任务？");
    $("lede").textContent = t(
      "Only one line changes. Does the work change hands?",
      "两份记录只差一句话，任务换人了吗？",
    );
    $("progressLabel").textContent = t("Pair", "第");
    $("taskLabel").textContent = t("Task", "任务");
    $("pairNav").setAttribute("aria-label", t("Choose a pair", "选择题组"));
    $("utility").setAttribute(
      "aria-label",
      t("Language and data", "语言和数据"),
    );
    $("guideLink").textContent = t(
      "Score your extractor ↗",
      "测试你的提取工具 ↗",
    );
    $("guideLink").href =
      github +
      "/blob/main/eval/owner-pairs/" +
      t("README.md", "README.zh-CN.md");
    $("disclaimer").textContent = t(
      "Fictional cases with public answers. Your choices stay on this page.",
      "题目均为虚构，答案公开。你的选择只保留在当前页面。",
    );
    $("feedback").textContent = t(
      "Suggest a fictional example ↗",
      "提供虚构反例 ↗",
    );
    $("feedback").href = dataset + "/discussions";
    $("download").textContent = t("Get all 16 cases ↗", "下载全部 16 题 ↗");
    $("download").href = dataset;
    const compare = $("compareLink");
    if (compare) {
      compare.textContent = t("Compare two runs", "对比两次结果");
      compare.href = "compare.html?lang=" + t("en", "zh");
    }
    $("reveal").textContent = t("Check both answers", "核对两份答案");
    $("evidenceKicker").textContent = t("Changed line", "变化的发言");
    $("reveal").onclick = () => {
      checked[index] = true;
      update();
      $("evidenceTitle").focus({preventScroll: true});
      $("evidence").scrollIntoView({block: "start"});
    };
    $("advance").onclick = () => {
      select((index + 1) % pairs.length);
      $("task").focus({preventScroll: true});
      $("pairNav").scrollIntoView({block: "start"});
    };
    $("app").hidden = false;
  }
  function select(i) {
    index = i;
    const pair = pairs[i];
    $("task").textContent = pair.task;
    $("progress").textContent =
      two(i + 1) + " / " + two(pairs.length) + t("", " 组");
    $("pairHeading").textContent = pair.items.map((row) => row.id).join(" + ");
    for (const [k, button] of [...$("pairNav").children].entries())
      button.setAttribute("aria-current", String(i === k));
    $("columns").replaceChildren(...pair.items.map(column));
    $("advance").textContent =
      i === pairs.length - 1
        ? t("Back to pair 1", "回到第 1 组")
        : t("Next pair →", "下一组 →");
    update();
  }
  function column(item, i) {
    const node = el("article", "column");
    node.dataset.item = i;
    const head = el("div", "columnHead");
    head.append(el("h2", "", side(i)), el("span", "", item.id));
    const turns = el("div", "transcript");
    for (const [n, turn] of item.turns.entries()) {
      const row = el("div", "turn");
      row.dataset.turn = n;
      row.append(
        el("span", "turnNo", turn.id),
        el("span", "speaker", turn.speaker),
        el("p", "utterance", turn.text),
      );
      turns.append(row);
    }
    const panel = el("div", "ownerPanel");
    const group = el("div", "choices");
    const owner = t("Who owns it?", "负责人");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", side(i) + " · " + owner);
    for (const option of [...new Set(item.turns.map((r) => r.speaker)), null]) {
      const button = el(
        "button",
        option === null ? "choice unassigned" : "choice",
        label(option),
      );
      button.setAttribute(
        "aria-pressed",
        String(option === selections[index][i]),
      );
      button.onclick = () => {
        if (option === selections[index][i]) return;
        checked[index] = false;
        selections[index][i] = option;
        for (const sibling of group.children)
          sibling.setAttribute("aria-pressed", String(sibling === button));
        update();
      };
      group.append(button);
    }
    panel.append(el("span", "choiceLabel", owner), group);
    node.append(head, turns, panel);
    return node;
  }
  function update() {
    const pair = pairs[index],
      answers = selections[index],
      ready = !answers.includes(undefined);
    const show = checked[index];
    $("reveal").disabled = !ready;
    $("reveal").setAttribute("aria-expanded", String(show));
    $("decisionHint").textContent = ready
      ? t("A and B can have the same answer.", "两份记录的答案可以相同。")
      : answers.every((x) => x === undefined)
        ? t(
            "Pick an owner for each. Choose Unassigned if nobody committed.",
            "请分别选择负责人。没人接下任务就选“待定”。",
          )
        : t("Still to answer · ", "还需作答 · ") +
          side(answers.findIndex((x) => x === undefined));
    for (const row of $("columns").querySelectorAll(".turn"))
      row.classList.toggle(
        "changed",
        show && Number(row.dataset.turn) === pair.changed,
      );
    $("evidence").hidden = !show;
    $("changedTurn").replaceChildren();
    $("reasons").replaceChildren();
    if (!show) return;
    const ok = pair.items.every((item, i) => answers[i] === item.owner);
    $("resultMark").className = ok ? "match" : "miss";
    $("resultMark").textContent = ok
      ? t("Both correct", "两份都答对了")
      : t("Compare your choices", "核对你的选择");
    const [a, b] = pair.items.map((r) => r.owner);
    $("evidenceTitle").textContent =
      a === b
        ? a === null
          ? t("The task stays open.", "两份记录都没人接手。")
          : t("The owner stays the same.", "负责人没有变。")
        : label(a) + " → " + label(b);
    pair.items.forEach((item, i) => {
      const turn = item.turns[pair.changed];
      const changed = el("div", "changedCard");
      changed.append(
        el("small", "", side(i) + " · " + turn.id + " · " + turn.speaker),
        el("p", "", turn.text),
      );
      $("changedTurn").append(changed);
      const reason = el("div", "reason");
      reason.append(
        el("strong", "", item.id + " · " + label(item.owner)),
        el("p", "", item.reason),
      );
      if (answers[i] !== item.owner)
        reason.append(
          el("p", "correction", t("You chose ", "你选了 ") + label(answers[i])),
        );
      $("reasons").append(reason);
    });
  }
  header();
  if (!pairs.length) {
    $("task").textContent = t(
      "Keep pairs-data.js beside this file, then reload.",
      "请把 pairs-data.js 放在同一目录后重新打开。",
    );
    $("advance").disabled = true;
    return;
  }
  pairs.forEach((pair, i) => {
    const button = el(
      "button",
      "",
      t("Pair " + two(i + 1), "第 " + (i + 1) + " 组"),
    );
    button.onclick = () => select(i);
    $("pairNav").append(button);
  });
  select(0);
})();
