(() => {
  "use strict";
  const get = id => document.getElementById(id);
  const zh = document.documentElement.lang.startsWith("zh");
  const t = (en, cn) => zh ? cn : en;
  const {sample, results} = window.OFFERS;
  const names = {
    keep: t("Keep", "保留"), remove: t("Remove", "删掉"), hold: t("Hold", "待核"),
    standard: t("Standard", "标准装"), gift: t("Gift", "礼盒装"),
    market: t("market", "市场"), offer: t("pack", "套装"), date: t("date", "日期"),
  };
  const fields = {
    capacity_ml: t("Capacity", "容量"), lid_in_box: t("Lid", "杯盖"),
    strap_in_box: t("Strap", "挂带"),
  };
  const values = {included: t("included", "附送"), excluded: t("excluded", "不送"), "450": "450 mL"};
  const partner = get("lang").getAttribute("href");
  const feedback = get("feedback").href;
  const radios = [...get("switches").querySelectorAll("input")];
  let downloadUrl;

  function explain(claim) {
    const [a, b] = claim.evidence;
    if (!a) return t("No applicable record. Check before promising it.", "没有适用记录，核实前先别写。");
    if (b) return t(a + " includes it. " + b + " excludes it.", a + " 写明附送，" + b + " 写明不送。");
    if (claim.id === "size") return a + t(" confirms 450 mL.", " 标明 450 毫升。");
    return a + (claim.verdict === "keep" ? t(" includes the lid.", " 明确带盖。") : t(" excludes the lid.", " 明确不带盖。"));
  }

  function recordList(excluded) {
    const reasons = new Map(excluded.map(x => [x.id, x.mismatch.map(key => names[key]).join(t(", ", "、"))]));
    const list = get("records").querySelector("ol");
    list.replaceChildren();
    for (const r of sample.records) {
      const li = document.createElement("li");
      const skip = reasons.get(r.id);
      li.className = skip ? "skip" : "active";
      for (const [tag, text] of [
        ["b", r.id],
        ["span", [r.market, names[r.offer], fields[r.field] + " " + values[r.value]].join(" · ")],
        ["small", r.start + " – " + r.end],
        ["em", skip ? t("Outside selection · ", "不适用 · ") + skip : t("In scope", "适用")],
      ]) {
        const item = document.createElement(tag);
        item.textContent = text;
        li.append(item);
      }
      list.append(li);
    }
  }

  function render() {
    const state = new URLSearchParams();
    for (const radio of radios) if (radio.checked) state.set(radio.name, radio.value);
    const key = ["market","offer","as_of"].map(name => state.get(name)).join("-");
    const {target, claims, excluded} = results[key];
    get("order").textContent = [target.market, names[target.offer], target.as_of].join(" · ");
    for (const claim of claims) {
      const row = document.querySelector('[data-id="' + claim.id + '"]');
      row.querySelector("strong").dataset.v = claim.verdict;
      row.querySelector("strong").textContent = names[claim.verdict];
      row.querySelector(".why").textContent = explain(claim);
      const part = document.querySelector('[data-part="' + claim.id + '"]');
      if (part) part.dataset.v = claim.verdict;
    }
    recordList(excluded);
    const initial = key === "JP-standard-2026-07-01";
    document.querySelector(".sub").textContent = initial
      ? t("Change Japan to Canada. Which claims can you keep?", "把日本换成加拿大，商品页还能保留哪几句？")
      : claims.some(c => c.verdict === "keep")
        ? t("Only the lid has support for this order.", "这份订单只有杯盖一项有依据。")
        : t("None of these records covers this order.", "这七条记录都不适用于当前订单。");
    if (/^https?:$/.test(location.protocol)) {
      history.replaceState(null, "", location.pathname + (initial ? "" : "?" + state));
    }
    get("lang").href = partner + "?" + state;
    get("reset").disabled = initial;
    const data = JSON.stringify({...sample, target}, null, 2) + "\n";
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    downloadUrl = URL.createObjectURL(new Blob([data], {type: "application/json"}));
    get("download").href = downloadUrl;
    get("download").download = "offer.json";
    const trace = claims.map(c => c.id + " → " + c.verdict).join(", ");
    const issue = new URL(feedback);
    issue.searchParams.set("title", "Claim Match · MUG-12 · " + key);
    issue.searchParams.set("body", [
      t("Fictional example only. Please omit private data.", "仅限虚构示例，请勿填写真实资料。"),
      "MUG-12 · " + key, trace, "",
      t("One fictional change:", "改动一条虚构记录："), "",
      t("Expected verdict and why:", "预期结果和依据："), "",
    ].join("\n"));
    get("feedback").href = issue.href;
    get("feedback").rel = "noreferrer";
  }

  function select(query) {
    for (const radio of radios) radio.checked = radio.defaultChecked;
    for (const radio of radios) if (query.get(radio.name) === radio.value) radio.checked = true;
    render();
  }
  select(new URLSearchParams(location.search));
  for (const id of ["switches", "reset", "download", "records"]) get(id).hidden = false;
  get("switches").addEventListener("change", render);
  get("reset").addEventListener("click", () => {
    select(new URLSearchParams());
    radios[0].focus();
  });
})();
