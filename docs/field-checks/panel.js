"use strict";
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const zh=params.get("lang")==="zh";
const t=(en,cn)=>zh?cn:en;
const repo="https://github.com/shizhen-yi/agent-field-checks";
const keys=Object.keys(samples),kinds=["demo","ready","other"];
const titles=t(["Restore Drill","Claim Match","Cut Credits","Idea Gate","Signal Panel"],["恢复演练","商品卖点核对","换镜与署名","创意去留","端侧状态回放"]);
const questions=t([
"All listed files match. Why can’t the restored project export?",
"Both cups hold 450 ml. Which one ships with a lid?",
"The bridge shot changed. Can we drop the music credit?",
"Everyone liked the idea. Who actually came back?",
"The panel is back online. Is the old press still valid?"
],["清单里的文件全对，恢复后为什么还是导不出？","同样是 450 毫升，哪款真的带盖？","桥面镜头换了，配乐署名也该删吗？","都说喜欢，后来有几个人真的用了？","已经重新连上，之前按的确认还算数吗？"]);
const variants=t([
["Missing cover","Complete","Version clash"],["Open cup","Straw shown","Blue finish"],["New shot","Same cut","Source checked"],["High interest","Pilot","Too few"],["Reconnect","Fresh press","Too late"]
],[["封面缺失","文件齐全","版本冲突"],["敞口款","吸管可见","蓝色款"],["换新镜头","原版未变","来源已核"],["口头喜欢","继续试点","样本不足"],["断线重连","新的按压","确认过期"]]);
const labels=t([
["Recover the cover","Declared checks pass","Resolve the version clash"],
["Remove the lid claim","Two claims match","Check the color"],
["Hold the new credit","Keep the existing line","Keep the score"],
["Stop this trial","Allow a small pilot","Wait for more evidence"],
["Reject the old press","Accept the new press","Reject the late press"]
],[["先找回封面","声明项全部通过","先查清版本"],["删掉带盖的说法","两条卖点均有依据","颜色需要补证"],["新画面署名待核","保留原署名","配乐署名要保留"],["停止这轮试验","可继续小范围试点","等更多有效样本"],["拒绝旧按压","新确认有效","拒绝过期确认"]]);
const notes=t([
["The inventory lists two files. The export also needs cover.txt. It never made the list, so matching both hashes tells only part of the story.","Both declarations and the cover match. The test builds an archive in memory from the sample. Real applications need a separate startup test.","Two version labels point to the same export. Check the source history before selecting a version, even though the files match."],
["The open model has no lid. Its capacity is still correct. Keep the 450 ml line and remove only the unsupported claim.","The same model has a straw in the structured record and in a human annotation. The script reads labels and never analyzes image pixels.","The record says nothing about color. Ask the supplier for that field before publishing the word blue."],
["Shot 01 uses a new still with an unchecked source. Shot 02 still uses the score. Verify the still before releasing the credits.","The selected opening is unchanged. Its one source has already been marked as reviewed by the editor.","The old still leaves the cut. The studio replacement enters. The score remains because shot 02 still uses it. This records editorial review only."],
["All three expressed interest. A follow-up superseded the only positive use record. Nobody met the behavior target.","All three people with known outcomes used the summary. One of four is unresolved, exactly the permitted share.","Only one of three has a known outcome. A 100% rate on one person cannot clear the four-person minimum."],
["AG00 lost its heartbeat while a press was active. Reconnection and a redraw do not restore the press. No command was sent.","Six heartbeats arrive. A new press at 200 ms is confirmed at 300 ms within the allowed window. This is a simulated log.","AG02 receives the confirmation at 201 ms, one millisecond too late. The old press stays canceled."]
],[
["清单只列了两份文件。导出还需要 cover.txt，它从没进过清单。即使两份文件哈希都一致，导出仍会缺件。","配置、入口和封面全部吻合。测试用这组样例在内存中生成了压缩包。真实应用能否启动仍需另测。","同一个导出文件对应两个版本标记。文件内容都能对上，仍要先核对来源记录。"],
["敞口款没有盖子，450 毫升的容量有依据。只删带盖这句，保留正确的容量。","同款参数和人工图片标注都能支持吸管可见。脚本读取人工标注，不识别图像。","产品资料缺少颜色字段。发布“蓝色”前，先向供应方核对。"],
["镜头 01 换用的画面来源待核。镜头 02 还在使用原曲，保留音乐署名，先补新画面的来源。","开场镜头沿用上一版。唯一的素材来源已由编辑标记为核对过。","旧画面撤下，工作室的新画面加入。镜头 02 还在用原曲，署名继续保留。这里只记录编辑的核对结果。"],
["三人都表示感兴趣。回访更新了唯一一条正向记录，最终没有人持续使用。","三名结果明确的人都用过摘要。四人中一人未决，刚好达到允许的上限。","三人中只有一人有明确结果。即便使用率显示 100%，也没达到至少四人的要求。"],
["AG00 按住时心跳中断。重连和重绘都不能恢复旧动作。这里没有发出真实指令。","六个槽位均收到心跳。200 毫秒发起的新按压，在第 300 毫秒确认，仍在有效期内。全程为软件模拟。","AG02 在第 201 毫秒才收到确认，晚了一毫秒。旧动作保持取消，不会自动重发。"]
]);
let i=Math.max(0,keys.indexOf(params.get("case"))),j=Math.max(0,kinds.indexOf(params.get("mode")));
const set=(id,s)=>{$(id).textContent=s};
function el(root,tag,s="",cls=""){const e=document.createElement(tag);e.textContent=s;e.className=cls;root.append(e);return e}
function pick(parent,text,active,fn){const b=el(parent,"button",text);b.type="button";b.setAttribute("aria-pressed",String(active));b.addEventListener("click",fn);return b}
const scene=$("scene");
const cap=s=>el(scene,"div",s,"scene-label");
function row(a,b,warn=false){const line=el(scene,"div","",warn?"row warn":"row");el(line,"span",a);el(line,"b",b)}
function renderIdea(result){
 const m=result.metrics;
 cap(t("SCHEDULE SUMMARY  /  TRIAL","日程摘要  /  试用观察"));
 row(t("Interested","感兴趣"),m.high_interest+" / "+m.people);
 row(t("Used · known outcomes","使用 / 结果明确"),m.used+" / "+m.decided);
 row(t("Unresolved","未决"),m.unclear+" / "+m.people);
 const l=el(scene,"label");l.htmlFor="cap";
 const input=el(scene,"input");input.type="range";input.id="cap";input.min="0";input.max="40";input.value=m.max_cost;
 const msg=el($("more"),"b","","small");msg.id="estimate";
 function slide(){l.textContent=t("Trial cost / test cap","费用 / 模拟上限")+"  "+m.cost+" / "+input.value;
 msg.textContent=t("What if? ","调整后  ")+(m.cost>Number(input.value)?t("Stop · over budget","停止，超出预算"):labels[i][j])}
 input.oninput=slide;slide();
}
function renderSignal(result){
 const events=result.events;
 const stages=t({heartbeat:"Heartbeat",heartbeat_timeout:"Timeout",press_start:"Press",redraw:"Redraw",reconnect:"Reconnect",touch_read:"Touch read failed",confirm:"Confirm"},{heartbeat:"心跳",heartbeat_timeout:"超时",press_start:"按下",redraw:"重绘",reconnect:"重连",touch_read:"触摸读取失败",confirm:"确认"});
 cap(t("SOFTWARE REPLAY  /  STEP THROUGH","软件模拟  /  选择事件回放"));
 const slots=el(scene,"div","","slots"),line=el(scene,"div"),ticks=el(scene,"div","","ticks");
 line.setAttribute("aria-live","polite");
 function step(k){const e=events[k];slots.replaceChildren();
  for(const [id,s] of Object.entries(e.snapshot)){
    el(slots,"span",id+" "+(s.held?"◆":!s.touch_ok?"!":s.online?"●":"○"),s.held?"held":s.online?"lit":"")
  }
  line.textContent=e.at+" ms · "+e.slot+" · "+stages[e.kind]+(e.accepted?"":t(" · Rejected"," · 已拒绝"));
  Array.from(ticks.children).forEach((b,n)=>b.setAttribute("aria-pressed",String(n===k)))
 }
 events.forEach((e,n)=>pick(ticks,e.seq,false,()=>step(n)));
 cap(t("● Online   ○ Offline   ◆ Held   ! Touch fault","● 在线  ○ 离线  ◆ 按住  ! 触摸故障"));step(events.length-1)
}
function setup(key,kind,decision){
 const folder=".agents/skills/"+key;
 set("setup-title",t("Use "+key+" in a Codex project","在 Codex 项目里用 "+key));
 set("setup-note",t(
  "Use a POSIX shell in an empty project with Node.js, Git and Python 3.9+. The first command downloads the Skill, creates a lockfile and may replace a copy with the same name. Review the files before running the second command.",
  "用兼容 POSIX 的终端，在空项目里准备好 Node.js、Git 和 Python 3.9+。第一条命令联网下载 Skill，生成锁文件，可能覆盖同名目录。检查文件后，再运行第二条命令。"
 ));
 set("install-cmd","DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill "+key+" --project --agent codex --copy --no-telemetry");
 set("test-cmd","python3 "+folder+"/scripts/check.py "+folder+"/examples/"+kind+".json");
 set("expect",t("Expected decision for this example","当前样例的预期 decision")+" · "+decision);
 set("copy-status","");
}
for(const type of ["install","test"]){
 const button=$("copy-"+type);
 set(button.id,type==="install"?t("Copy install","复制安装命令"):t("Copy check","复制自测命令"));
 button.onclick=async()=>{
  const code=$(type+"-cmd"),text=code.textContent;
  try{
   await navigator.clipboard.writeText(text);
   if(code.textContent===text)set("copy-status",type==="install"?t("Install command copied.","已复制安装命令。"):t("Check command copied.","已复制自测命令。"));
  }catch{
   if(code.textContent!==text)return;
   const range=document.createRange();
   range.selectNodeContents(code);
   const selection=window.getSelection();
   if(selection){selection.removeAllRanges();selection.addRange(range)}
   set("copy-status",t("Copy the selected command manually.","请手动复制选中的命令。"));
  }
 };
}
// Compare one saved field decision with three independent title readings.
const titleCases=capacityExample.items.filter(item=>item.lang===(zh?"zh":"en"));
let selectedTitle=0;
set("tryCapacity",t("What if the field is right but the title says 450 L? →","容量字段正确，标题却写了 450 升？ →"));
set("capacityHeading",t("PROOFREAD THE CAPACITY","校样 · 核对标题里的容量"));
set("capacityFact",t("Source and entered value","资料与录入值")+" · "+capacityExample.value+" mL · "+capacityExample.decision);
set("enableTitle",t("Check the title too","同时核对标题"));
$("titleVariants").setAttribute("aria-label",t("Choose a title","选择标题"));
function reviewTitle(){
  const item=titleCases[selectedTitle], enabled=$("checkTitle").checked;
  Array.from($("titleVariants").children).forEach((b,n)=>b.setAttribute("aria-pressed",String(n===selectedTitle)));
  set("printedTitle",item.text);
  const matched=item.result==="surface_match";
  $("verdict").className=enabled?(matched?"literal":"verify"):"";
  if(!enabled){
    set("verdict",t("Title unchecked","未核对标题"));
    set("whyTitle",t("All three drafts have 450 in the field. Compare the actual titles before publishing.","三份草稿录入的都是 450。上架前还要核对标题里写的数字和单位。"));
    return;
  }
  set("verdict",matched?t("Capacity matches","容量字面一致"):t("Check before publishing","需要人工复核"));
  const reasons=t([
    "The title says litres. The product record says millilitres.",
    "A minus sign changes the quantity. Check the source before editing.",
    "The number and unit match this field. Other wording still needs review."
  ],[
    "标题写的是升，商品资料写的是毫升。",
    "数字前多了一个负号。修改前先核对原始资料。",
    "数字和单位与容量字段一致。标题其余内容仍需人工复核。"
  ]);
  set("whyTitle",reasons[selectedTitle]);
}
titleCases.forEach((item,n)=>{
  const label=item.text.replace(/^(Travel cup, |随行杯，容量)/,"");
  pick($("titleVariants"),label,n===0,()=>{selectedTitle=n;reviewTitle()});
});
$("checkTitle").onchange=reviewTitle;
reviewTitle();
function render(){
 const key=keys[i],kind=kinds[j],data=samples[key][kind],r=data.result;
  const challenge = $("challenge");
  challenge.hidden = key !== "claim-match";
  challenge.href = "copy-review/" + (zh ? "zh.html" : "");
  challenge.textContent = t("Edit three listings →", "试改三条商品标题 →");
  const cueLink = $("cueLink");
  cueLink.hidden = key !== "cut-credits";
  cueLink.href = "cues.html?lang=" + t("en","zh");
  cueLink.textContent = t("Cut the music. Cut the credit? →", "剪掉配乐，署名也删吗？ →");
  const replyLink = $("replyLink");
  replyLink.hidden = key !== "idea-gate";
  replyLink.href = "reply.html?lang=" + t("en","zh");
  replyLink.textContent = t("What if one more person replies? →", "最后一条回复能改变决定吗？ →");
  const litreLink = $("litreLink");
  litreLink.hidden = key !== "claim-match";
  litreLink.href = "litre.html?lang=" + t("en","zh");
  litreLink.textContent = t("Check a multipack CSV →", "核对组合装 CSV →");
  const gradeLink = $("gradeLink");
  gradeLink.hidden = key !== "claim-match";
  gradeLink.href = "packing-test.html?lang=" + t("en","zh");
  gradeLink.textContent = t("Score 32 AI reviews →", "复核 32 条 AI 判断 →");

  const offerLink = $("offerLink");
  offerLink.hidden = key !== "claim-match";
  offerLink.href = "offer/" + (zh ? "zh.html" : "index.html");
  offerLink.textContent = t("Does this order include a lid? →", "今天这单带杯盖吗？ →");
  const feedbackLink = document.getElementById('trial-feedback');
  if (location.protocol !== 'file:') {
    feedbackLink.hidden = false;
    feedbackLink.textContent = zh ? '反馈这次试用' : 'Share feedback';
    feedbackLink.href = '../feedback/?project=agent-field-checks&lang=' + (zh ? 'zh' : 'en') + '&task=' + key + '&mode=' + kind;
  }
 const query=lang=>"?lang="+lang+"&case="+key+"&mode="+kind;
 const file=location.protocol==="file:"?"index.html":"";
 const isClaim=key==="claim-match", showProof=isClaim&&kind==="ready";
 $("tryCapacity").hidden=!isClaim||showProof;
 $("tryCapacity").href=file+"?lang="+t("en","zh")+"&case=claim-match&mode=ready#capacity";
 $("capacity").hidden=!showProof;
 const anchor=showProof&&location.hash==="#capacity"?"#capacity":"";
 if(!file)history.replaceState(null,"",query(t("en","zh"))+anchor);
 $("locale").href=file+query(t("zh","en"))+anchor;
 document.title=titles[i]+" · Agent Field Checks";
 set("title",questions[i]);set("tag","0"+(i+1)+" / 05   —   "+key.toUpperCase());
 Array.from($("cases").children).forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));
 $("modes").replaceChildren();
 variants[i].forEach((s,n)=>pick($("modes"),s,n===j,()=>{j=n;render();$("modes").children[n].focus({preventScroll:true})}));
 set("result",t("RESULT","核验结论")+"   /   "+r.decision);
 set("decision",labels[i][j]);set("explain",notes[i][j]);
 $("decision").parentElement.classList.toggle("ok",["ready","pilot","changes_detected"].includes(r.decision));
 scene.replaceChildren();scene.className=key;$("more").replaceChildren();
 if(i===0){
   cap(t("WORKSPACE   /   EXPORT","工作区核验   /   导出"));
   row(t("Files matched","清单匹配"),r.manifest.restored+" / "+r.manifest.checked);
   row("cover.txt",r.entrypoints.missing.length?t("Missing","缺失"):t("Found","存在"),!!r.entrypoints.missing.length);
   row(t("Version","版本"),r.conflicts.length?"1.0.0 ↔ 2.0.0":"1.0.0",!!r.conflicts.length);
   row(t("Entry check","入口核对"),r.runnable.length?t("Pass","通过"):t("Hold","暂停"),!r.runnable.length);
 }else if(i===1){
   cap(t("SKU   /   COPY REVIEW","款型   /   卖点核对"));el(scene,"strong",r.claims[0].sku);
   r.claims.forEach(x=>{row(x.field,x.claimed,x.status==="contradicted");row(t("Source","资料记录"),x.recorded??t("Unknown","待补"))})
 }else if(i===2){
   cap(t("CREDIT LINES   /   CUT DIFF","片尾署名   /   换版差异"));
   const delta=r.credit_delta;
   for(const [type,mark] of [["removed","−"],["added","+"],["retained","="]]){
    for(const line of delta[type])row(mark,line.credit,type==="removed");
   }
   el(scene,"div",r.selected.map(s=>s.file).join("   /   "),"small")
 }else if(i===3)renderIdea(r);else renderSignal(r);
 setup(key,kind,r.decision);
 set("record",JSON.stringify(data,null,2));
 set("run",t("Unzip, then run offline with Python 3.9+","解压后在目录内用 Python 3.9+ 离线运行"));
 el($("run"),"code","python3 scripts/check.py examples/"+kind+".json");
 set("download",t("Download ","下载 ")+key+".zip ↓");$("download").href=key+".zip";
 $("format").href=repo+"/blob/main/skills/"+key+"/format.md";
 $("code").href=repo+"/tree/main/skills/"+key;
}
document.documentElement.lang=t("en","zh-CN");
document.querySelector("header b").textContent=t("FIELD CHECKS","现场核验");set("locale",t("简体中文","English"));$("home").href=t("../en/","../");
set("format",t("Input ↗","输入格式 ↗"));set("code",t("View source ↗","源码 ↗"));
set("inspect",t("Inspect the example input and saved Python output","查看样例输入和 Python 原始输出"));
set("scope",t("Fictional examples · Saved Python results · Local interaction only","虚构样例 · 回放 Python 实际输出 · 操作仅在本页生效"));
titles.forEach((s,n)=>{const b=pick($("cases"),s,i===n,()=>{i=n;j=0;render()});const number=document.createElement("span");number.textContent="0"+(n+1);b.prepend(number)});
// A file URL can still contain mode=ready after switching panels in place.
// Following the same fragment again would leave the proof hidden.
if(location.protocol==="file:"){
 $("tryCapacity").addEventListener("click",event=>{
  if(event.metaKey||event.altKey||event.ctrlKey||event.shiftKey||event.button!==0)return;
  event.preventDefault();
  j=kinds.indexOf("ready");
  render();
  $("checkTitle").focus({preventScroll:true});
  $("capacity").scrollIntoView({block:"center"});
 });
}
render();
if(location.hash==="#capacity"&&!$("capacity").hidden){
  requestAnimationFrame(()=>$("capacity").scrollIntoView({block:"center"}));
}

document.getElementById('static-sample').hidden=true
