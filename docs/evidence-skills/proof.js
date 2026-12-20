"use strict";
const $ = selector => document.querySelector(selector);
const zh = new URLSearchParams(location.search).get("lang") === "zh";
const t = (en, cn) => zh ? cn : en;
const repo = "https://github.com/shizhen-yi/evidence-skills";
const pages = [
  {
    id: "report", name: "trace-weekly-report", file: "wrong-base.json",
    label: t("Weekly report", "周报溯源"),
    title: t("The total checks out. Would you send this?", "净额算对了，这份周报能发吗？"),
    statement: t("Net sales reached <strong>281</strong>, up <mark>40.5%</mark>.",
      "本周净销售额 <strong>281</strong>，增长 <mark>40.5%</mark>。"),
    source: t("Sales 300 − returns 19 · Prior net in draft <mark>200</mark>",
      "销售 300 − 退货 19 · 原稿上期净额 <mark>200</mark>"),
    ask: t("Where did 200 come from?", "上期的 200 从哪儿来？"),
    hint: t("The draft’s math works if you use its own baseline. Try adding last week’s two rows.",
      "用原稿的上期数字验算，增幅恰好能对上。试着把上周的两行明细加起来。"),
    reveal: t("Check prior rows", "翻开上周明细"),
    result: "130 + 120 = 250",
    detail: t("North　140 − 10 = 130<br>South　130 − 10 = 120", "北店　140 − 10 = 130<br>南店　130 − 10 = 120"),
    math: "(281 − 250) ÷ 250 = 12.4%",
    keep: t("Keep 40.5%", "保留 40.5%"), change: t("Use 12.4%", "改成 12.4%"),
    feedback:[
      t("Hold the report. A base of 200 gives 40.5%, but the prior rows add up to 250. Which row would you exclude, and why?",
        "先别发。用 200 才能算出 40.5%，可两行合计是 250。需要说明剔除了哪笔数据、为什么剔除。"),
      t("The arithmetic works. Before sending, confirm the dates and stores cover comparable periods. The report includes an extra day for North.",
        "按现有数据算对了。发出前还要核对日期和门店范围，本期北店比上期多列了一天。")],
  },
  {
    id:"interview", name:"interview-evidence", file:"demo.json",
    label:t("Interview","面试复盘"),
    title:t("Who found the duplicates?", "谁更早发现了重复工单？"),
    statement:t("“I introduced a small triage sheet and <mark>the team</mark> found duplicate tickets sooner.”",
      "“我做了一张简单的分诊表，<mark>团队</mark>更早发现了重复工单。”"),
    source:t("Answer 01 · Support operations","回答 01 · 客服运营（译文）"),
    ask:t("Would you lead with a number?", "该加一个数字吗？"),
    hint:t("A suggested rewrite says “I cut response time by 30%.” Find what the speaker actually said.",
      "有人建议改成“我将响应时间缩短了 30%”。先看看回答里有哪些依据。"),
    reveal:t("Locate excerpts","定位原话"),
    result:t("Two excerpts. No metric.","两段原话，缺少指标。"),
    detail:t("Individual · I introduced a small triage sheet<br>Team · the team found duplicate tickets sooner",
      "个人 · 我做了一张简单的分诊表<br>团队 · 团队更早发现了重复工单"),
    math:t("The proposed 30% has no source in this answer.", "回答里找不到 30% 的出处。"),
    keep:t("Use 30%","写上 30%"),change:t("Ask first","先追问"),
    feedback:[
      t("Leave that number out. Finding duplicates sooner is different from a shorter response time. Neither change is quantified.",
      "删掉这个数字。更早发现重复工单和缩短响应时间是两件事，回答里也没有量化结果。"),
      t("Ask “How did you measure sooner?” Until then, keep the team as the subject and describe the sheet you made.",
      "先问“你们是怎么衡量更早的？” 目前可以讲自己做的分诊表，把发现重复工单归给团队。")],
  },
  {
    id:"edit", name:"edit-with-voice", file:"fictional-bilingual-draft.txt",
    label:t("Draft","改稿保真"),
    title:t("Same number. Same promise?", "数字没变，意思也没变吗？"),
    statement:t("“It cut rework by <mark>12.5%</mark>.”","“它省了 <mark>12.5%</mark> 的返工。”"),
    source:t("Proposed edit · First-person draft","改后建议稿 · 第一人称自述"),
    ask:t("What got cut?", "删掉了哪层意思？"),
    hint:t("The shorter sentence still has the percentage. Read the line the author wrote.",
      "缩句后百分比还在。对照原话，看看作者原本有多大把握。"),
    reveal:t("Read the original","查看原句"),
    result:t("“It cut rework by about 12.5%, but I have not finished the sample run.”","“它大约省了 12.5% 的返工，但我还没有把样本跑完。”"),
    detail:t("Sentence 4 · Preview flags the loss of “about”.","第 2 句 · 预检提示“大约”被删掉了。"),
    math:t("The unfinished test still needs a human reader.","样本是否跑完，还需要人核对。"),
    keep:t("Keep short edit","用短句"), change:t("Restore context","恢复原意"),
    feedback:[
      t("The edit makes an estimate sound final. Put back “about” and the unfinished run.",
        "短句把阶段性估算写成了定论。应保留“大约”和“样本还没跑完”。"),
      t("Try “So far, I’ve seen about 12.5% less rework. I’m still testing.”",
        "可以写成“大概少了 12.5% 的返工，样本我还没跑完。”")],
  }
];
const currency = {
  id:"currency", name:"edit-with-voice", file:"currency-swap.json",
  label:t("Draft","改稿保真"),
  title:t("Which payment is in euros?", "哪一笔要付欧元？"),
  statement:t("Deposit <span class='amount'><mark>EUR</mark> 40</span>, balance <span class='amount'><mark>USD</mark> 90</span>.",
    "订金 <span class='amount'>40 <mark>欧元</mark></span>，尾款 <span class='amount'>90 <mark>美元</mark></span>。"),
  source:t("Proposed edit · Fictional payment terms", "建议稿 · 虚构付款说明"),
  ask:t("Did either amount change?", "40 和 90 都在，能通过吗？"),
  hint:t("Check the deposit first, then the balance.", "先看订金，再看尾款。"),
  reveal:t("Compare drafts","对照原稿"),
  result:t("Deposit <span class='amount'>USD 40</span>, balance <span class='amount'>EUR 90</span>.",
    "订金 <span class='amount'>40 美元</span>，尾款 <span class='amount'>90 欧元</span>。"),
  detail:t("The figures stayed put. The edit swapped the currencies.", "数字都没动，订金和尾款的币种却对调了。"),
  math:'<code class="warning">currency-changed</code> '+t("Preview · sentence 2","预检 · 第 1 句"),
  keep:t("Accept edit","采用建议稿"), change:t("Keep original","保留原稿"),
  feedback:[
    t("That switches the deposit to EUR. Check the invoice first. An explicit approval still applies the edit.",
      "这样会把订金改成欧元。脚本会提示你核对原单，确认后仍会应用修改。"),
    t("The original puts the balance in EUR. Confirm both labels with the author before changing them.",
      "原稿用欧元付尾款。换币种前，先找作者逐笔确认。")],
};
const decimal = {
  id:"decimal", name:"edit-with-voice", file:"one-dot.json",
  label:t("Draft","改稿保真"),
  title:t("Would you sign off on this fee?", "这笔服务费，你会签字吗？"),
  statement:t("“The service fee was <mark>.5%</mark>.”","“服务费率为 <mark>.5%</mark>。”"),
  source:t("Proposed edit · Fictional $1,000 invoice", "建议稿 · 虚构账单金额为 1,000 美元"),
  ask:t("How much would you pay?", "这笔服务费是多少？"),
  hint:t("Read the rate aloud. Now compare it with the original line.", "读一遍费率，再和原句对一对。"),
  reveal:t("Compare drafts","对照原稿"),
  result:t("“The service fee was <strong>5%</strong>.”", "“服务费率为 <strong>5%</strong>。”"),
  detail:t("The original fee is $50. The edit adds one decimal point and drops it to $5.",
    "原稿算出 50 美元。多了一个小数点，服务费就只剩 5 美元。"),
  math:'<code class="warning">numbers-changed</code> '+t("Preview · sentence 2", "预检 · 第 1 句"),
  keep:t("Accept .5%","采用 .5%"), change:t("Keep 5%","保留 5%"),
  feedback:[
    t("The edit cuts the fee by $45. The script warns you but still applies an approved change. Check the invoice first.",
      "这样改会少收 45 美元。脚本会提醒你，确认后仍会执行。请先核对账单。"),
    t("The original says 5%. Keep it until the author confirms a change. Writing .5% as 0.5% would keep the same value.",
      "原稿写的是 5%，改动前先找作者确认。若只是把 .5% 写成 0.5%，数值才没变。")],
};
$("#edits").setAttribute("aria-label",t("Editing examples","改稿练习"));
$("#qualifier").textContent=t("A · Tone","A · 限定词");
$("#case-decimal").textContent=t("B · Decimal","B · 小数点");
$("#case-currency").textContent=t("C · Currency","C · 币种");
const total = {
  id:"total", name:pages[0].name, file:"mixed-currency.json", label:pages[0].label,
  title:t("Can we report USD 100?", "合计是 100 美元吗？"),
  statement:t("Net sales rose <mark>25%</mark> to <strong class='amount'>USD 100</strong>.",
    "净销售额增长 <mark>25%</mark>，达到 <strong class='amount'>100 美元</strong>。"),
  source:t("This week　80 + 20<br>Last week　USD 80", "本周　80 + 20<br>上周　80 美元"),
  ask:t("Can we add these two rows?", "这两笔能直接相加吗？"),
  hint:t("Last week’s figure is confirmed. Look at what the draft left out of this week’s breakdown.",
    "上周的数字已经核实。看看原稿省去了本周明细中的什么信息。"),
  reveal:t("Read both rows", "查看两笔明细"),
  result:t("Two currencies", "币种不同"),
  detail:t("L1　USD 80<br>L2　EUR 20", "L1　80 美元<br>L2　20 欧元"),
  math:t("No exchange rate is given. The total and growth are on hold.",
    "没有换算依据。合计与增幅均待核。"),
  keep:t("Use USD 100", "写 100 美元"), change:t("Hold the total", "暂缓汇总"),
  feedback:[
    t("That treats EUR 20 as USD 20. Check the original currency on L2 before reporting a total.",
      "这相当于把 20 欧元直接当成了 20 美元。先回看 L2 的原始币种。"),
    t("Keep the two amounts separate. If you need one total, confirm a conversion method and rate first. The helper checks labels and performs no conversion.",
      "先按币种分列。需要合计时，先确认换算方法与汇率。脚本只核对标签，不做换汇。")
  ]
};
const amount={
  id:"amount", name:pages[0].name, file:"damaged-amount.json", label:pages[0].label,
  title:t("Can you sign off on 92?", "这笔合计能填 92 吗？"),
  statement:t("The draft says <mark>92</mark> in sales. No returns.",
    "周报写着销售额 <mark>92</mark>，没有退货。"),
  source:t("L1 &nbsp; 80<br>L2 &nbsp; <code>1__2</code>", "L1 &nbsp; 80<br>L2 &nbsp; <code>1__2</code>"),
  ask:t("What did L2 say?", "L2 原来写的是什么？"),
  hint:t("Removing the underscores gives 12. The total would match. Is that enough?",
    "删掉两条下划线，第二笔就成了 12，合计正好对上。这就能发了吗？"),
  reveal:t("Check L2", "核对 L2"),
  result:t("L2 needs a second look", "回查第二笔"),
  detail:t("The checker stopped at <code>source_rows[1].sales</code>. The amount contains two underscores.",
    "销售额里有两条下划线。脚本停在第二行的 <code>source_rows[1].sales</code>。"),
  math:t("Exit code 2. No total was calculated.", "退出码 2，未计算合计。"),
  keep:t("Use 12", "按 12 算"), change:t("Check the original", "查原始单据"),
  feedback:[
    t("12 makes the draft add up, but L2 is the number you need to verify. Check the store record first.",
      "12 能让合计对上，但周报不能替 L2 作证。先查门店的原始单据。"),
    t("Keep L2 as received. Verify the amount against the store record, correct a copy and run the check again.",
      "保留 L2 原样。找到门店单据，确认金额后在副本里修正，再跑一次核对。")
  ]
};
$("#case-amount").textContent=t("C · Amount","C · 金额");
$("#reports").setAttribute("aria-label",t("Weekly report examples","周报样例"));
$("#growth").textContent=t("A · Growth","A · 增幅");
$("#case-total").textContent=t("B · Total","B · 合计");
const quote={
  id:"quote", name:"interview-evidence", file:"turns.json",
  label:t("Interview","面试复盘"),
  title:t("Did the patch ship?", "补丁发出去了吗？"),
  statement:t("The release note quotes Ari: “<mark>ship the patch</mark>”.", "进展简报引用了 Ari 的原话 “<mark>ship the patch</mark>”。"),
  source:t("Q5 · Draft excerpt","Q5 · 简报摘录"),
  ask:t("Would you mark it as shipped?", "你会写成已发布吗？"),
  hint:t("A search found the exact words once in Ari’s turns. Read what came before them.",
    "在 Ari 的发言中，原样找到了这几个词。看看前面说了什么。"),
  reveal:t("Read the whole turn","查看完整发言"),
  result:"“We did not ship the patch.”",
  detail:t("Ari · T04 · Characters 11–25, end excluded. The quote starts just after “not”.",
    "Ari · T04 · 字符区间 [11, 25)。引文刚好从否定词 not 之后开始。"),
  math:t("3 of 6 excerpts have one location. Q5 needs the rest of the sentence.",
    "6 条引语中有 3 条能唯一定位。Q5 少了关键的否定词。"),
  keep:t("Mark as shipped","写成已发布"),change:t("Keep the negative","保留否定"),
  feedback:[
    t("That reverses Ari’s answer. The excerpt appears in T04, but Ari said they did not ship.",
      "这会把 Ari 的原意写反。引文在 T04 里，整句说的是没有发布。"),
    t("Ari said they did not ship. Lee’s next line says “might” and “next week”. Keep that plan separate.",
      "Ari 说没有发布。Lee 下一句说下周可能发布，计划要另记。")]
};
const may={
  id:"may", name:"interview-evidence", file:"may.json", label:pages[1].label,
  title:t("Who shipped in May?", "谁在五月上线了？"),
  statement:t("A and B both said “<mark>ship in May</mark>”.", "甲和乙的回答里都有“<mark>五月上线</mark>”。"),
  source:t("Two excerpts from separate interviews", "两场访谈，各取一段"),
  ask:t("Would you credit both people?", "两人都能记一笔成果吗？"),
  hint:t("Read one word to the left of each excerpt.", "把引文前后的词放回来，看看证据变了没有。"),
  reveal:t("Read both answers", "展开两句原话"),
  result:t("A “I <strong>did</strong> ship in May.”", "甲　“我在五月上线<strong>了</strong>。”"),
  detail:t("B “I <strong>may</strong> ship in May.”", "乙　“我<strong>可能</strong>在五月上线。”"),
  math:t("The month is the same. Which answer describes a completed release?", "月份一样。哪一句说的是已经发生的事？"),
  keep:t("Credit both", "两人都记"), change:t("A only", "只记甲"),
  feedback:[
    t("B says “may”. Ask what actually shipped before giving credit.", "乙说的是“可能”。先追问进度，再决定是否记录成果。"),
    t("A reports a release. B describes a possibility. The helper flags “may” and leaves ownership open. Ask B what shipped.", "甲说已经上线。乙只说有可能。脚本给乙标出待核实，下一步问乙实际完成了什么。")]
};
$("#case-may").textContent=t("C · May","C · 五月");
$("#interviews").setAttribute("aria-label",t("Interview examples","访谈样例"));
$("#owner").textContent=t("A · Credit","A · 归属");
$("#case-quote").textContent=t("B · Quote","B · 引语");
let selected, showing;
document.documentElement.lang=t("en","zh-CN");
$("#back").href=t("../en/","../");
$("nav").setAttribute("aria-label", t("Cases","样例"));
$("#locale").textContent=t("中文","English");
$("#example").textContent=t("Input ↗","输入 ↗");
$("#guide").textContent=t("Read the Skill ↗","阅读 Skill ↗");
$("#limit").textContent=t("Fictional samples. This page replays prepared results. Download the Python helper to check your own files locally.",
  "这是虚构样例的结果回放。下载后可用 Python 脚本在本机检查自己的文件。");
function display(open) {
  showing=open;
  const item=selected;
  $("#margin").classList.toggle("pair",open && item.id==="may");
  $("#check").textContent=open?t("Reset","重置"):item.reveal;
  $("#check").setAttribute("aria-expanded",String(open));
  $("#extract").classList.toggle("show",open);
  $("#decision").hidden=!open;
  $("#out").textContent="";
  $("#margin").innerHTML='<span class="label">'+(open?(item.id==="report"?t("Prior week","上期实算"):item.id==="total"?t("Source rows","明细"):t("Source check","对照原文")):t("Margin note","页边批注"))+
    '</span><b>'+(open?item.result:item.ask)+'</b><p>'+(open?item.detail:item.hint)+'</p>'+
    (open?'<p><small>'+item.math+'</small></p>':'');
  for (const [i,button] of [...document.querySelectorAll("#decision button")].entries()){
    button.textContent=i?item.change:item.keep;
    button.setAttribute("aria-pressed","false");
    button.onclick=()=>{
      $("#out").textContent=item.feedback[i];
      $("#out").scrollIntoView({block:"nearest"});
      for (const el of document.querySelectorAll("#decision button")) el.setAttribute("aria-pressed",String(el===button));
    };
  }
}
const examples = new Map([decimal, currency, amount, total, quote, may].map(item=>["#"+item.id,item]));
function select(){
  const example=examples.get(location.hash);
  const idx=Math.max(0,pages.findIndex(p=>example?p.name===example.name:"#"+p.id===location.hash));
  selected=example || pages[idx];
  $("#edits").hidden=pages[idx].id!=="edit";
  $("#qualifier").setAttribute("aria-pressed",String(selected.id==="edit"));
  $("#case-currency").setAttribute("aria-pressed",String(selected.id==="currency"));
  $("#case-decimal").setAttribute("aria-pressed",String(selected.id==="decimal"));
  $("#interviews").hidden=pages[idx].id!=="interview";
  $("#case-may").setAttribute("aria-pressed",String(selected.id==="may"));
  $("#owner").setAttribute("aria-pressed",String(selected.id==="interview"));
  $("#case-quote").setAttribute("aria-pressed",String(selected.id==="quote"));
  $("#reports").hidden=idx!==0;
  $("#growth").setAttribute("aria-pressed",String(selected.id==="report"));
  $("#case-amount").setAttribute("aria-pressed",String(selected.id==="amount"));
  $("#case-total").setAttribute("aria-pressed",String(selected.id==="total"));
  const feedbackLink = document.getElementById('trial-feedback');
  if (location.protocol !== 'file:') {
    feedbackLink.hidden = false;
    feedbackLink.textContent = zh ? '反馈这次试用' : 'Share feedback';
    feedbackLink.href = '../feedback/?project=evidence-skills&lang=' + (zh ? 'zh' : 'en') + '&task=' + selected.id;
  }
  const root=repo+"/blob/main/skills/"+selected.name+"/";
  $("#locale").href=t("?lang=zh","?lang=en")+"#"+selected.id;
  document.querySelectorAll("nav button").forEach((b,i)=>b.setAttribute("aria-pressed", String(i===idx)));
  $("#slug").textContent="0"+(idx+1)+"  /  "+selected.label;
  document.title=selected.title+" · Evidence Skills";
  $("h2").textContent=selected.title;
  $("#extract").innerHTML="<blockquote>"+selected.statement+"</blockquote><p>"+selected.source+"</p>";
  $("#example").href=root+"examples/"+selected.file;
  $("#guide").href=root+"SKILL.md";
  $("#download").href=selected.name+".zip";
  $("#download").textContent=t("Download ZIP ↓","下载 ZIP ↓");
  if(location.protocol==="file:"){
    $("#limit").textContent=t(
      "Fictional replay. For local checks, open "+selected.name+".zip beside this page.",
      "这是虚构样例回放。如需本地脚本，请打开网页同目录下的 "+selected.name+".zip。"
    );
  }
  display(false);
}
function openCase(id){
  if(location.hash!=="#"+id)location.hash=id;
  // Update copyable links before the deferred hashchange.
  select();
}
$("#qualifier").onclick=()=>openCase("edit");
$("#case-currency").onclick=()=>openCase("currency");
$("#case-decimal").onclick=()=>openCase("decimal");
$("#owner").onclick=()=>openCase("interview");
$("#case-may").onclick=()=>openCase("may");
$("#case-quote").onclick=()=>openCase("quote");
$("#growth").onclick=()=>openCase("report");
$("#case-total").onclick=()=>openCase("total");
$("#case-amount").onclick=()=>openCase("amount");
pages.forEach(item=>{
  const button=document.createElement("button");
  button.textContent=item.label;
  button.onclick=()=>openCase(item.id);
  $("nav").append(button);
});
$("#check").onclick=()=>{
  display(!showing);
  if(showing)$("#decision").scrollIntoView({block:"nearest"});
};
window.addEventListener("hashchange",()=>{
  if(location.hash!=="#"+selected.id)select();
});
select();
