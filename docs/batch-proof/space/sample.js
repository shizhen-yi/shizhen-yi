'use strict';
const el = id => document.getElementById(id);
let zh = new URLSearchParams(location.search).get('lang') === 'zh';
const copy = {
 eyebrow:['LM-EVAL  /  TWO SYNTHETIC RECORDS','LM-EVAL  /  两条虚构日志'],
 head:['Same prompt hash. Same input?', '提示词哈希相同，输入就一样吗？'],
 intro:['Change the row order or remove one space. Run the published Python checker right here.', '换一下行序，或删掉一个空格。用正式发布的 Python 脚本，看看哪种改动会触发复查。'],
 choose:['1. Change the second file','1. 改动第二份文件'],
 rows:['Reverse the two rows','交换两行的顺序'],
 space:['Remove the space before B','删掉 B 前的空格'],
 base:['Original','原文件'],next:['Candidate','待查文件'],
 notation:['␠ marks a space. Each sample keeps its prompt hash.','␠ 代表一个空格。每道题的提示词哈希保持不变。'],
 run:['Run Python check →','运行 Python 检查 →'],
 loading:['The first run loads Python from jsDelivr and may take a few seconds. Only the two public examples run in your browser.','首次运行从 jsDelivr 加载 Python，可能需要稍等。仅在浏览器里核对两条公开样例。'],
 result:['2. Inspect the result','2. 查看检查结果'],
 empty:['Ready to compare','等待运行'],
 hint:['Which line would you check if the samples came back in a different order?','如果两行顺序反了，你会怎么找回原来的那条记录？'],
 wait:['Loading Python…','正在加载 Python…'],busy:['Checking…','正在核对…'],
 standby:['The first load can take a moment. You can still read the experiment below.','首次加载可能需要一点时间，可以先读下面的实验记录。'],
 altered:['Run again to compare these settings with your last run.','设置已改变。再运行一次，和上次的结果对照。'],
 error:['Check did not run','本次没有跑出结果'],
 trouble:['The browser could not finish this check. Retry or use the offline ZIP.','浏览器没能完成检查。可以重试，或下载离线版。'],
 raw:['Show actual JSON report','查看实际 JSON 报告'],
 ask:['Change one switch and run again. Which result surprised you?','只改一个选项再跑一次。哪一步和你预想的不一样？'],
 safety:['Copy the result to the original discussion or open a public GitHub issue. Add one observation. Keep private logs out.','可复制结果回原帖，加一句观察。也可以去 GitHub 公开反馈，请勿贴业务日志。'],
 copy:['Copy result','复制结果'], issue:['Give feedback ↗','去 GitHub 反馈 ↗'],
 download:['Get the offline CLI','下载离线版'],light:['Try the small receipt demo','试试轻量回执示例'],
 why:['Where the missing space came from','为什么要查这一个空格？'],
 actual:['A reader changed target_delimiter in a Global-MMLU English dev replay. We repeated the test with lm-eval 0.4.13, zero shots and the dummy model. All 285 prompt hashes still matched, but 1,140 answer choices lost a leading space. We checked the recorded inputs only. The two rows above are fictional.','一位开发者把题干和答案之间的分隔符从一个空格改成了空字符串。我们用 lm-eval 0.4.13 在 Global-MMLU 英文开发集复测，285 个提示词哈希全都相同，1,140 个选项却都少了一个空格。实验使用零样本和模拟模型，只检查记录的输入。上面的两行是虚构样例。'],
 full:['Reproduce all 285','复现全部 285 题'],source:['Python source','查看 Python 源码'],original:['Original discussion','原始讨论'],
 local:['No uploads. No saved history.','不上传文件，不保存试跑记录。']
};
const t = key => copy[key][zh?1:0];
let worker, timer, waiting=false, ready=false, result=null, previous=null, failed=false;
function settings() {return {reverse:el('reverse').checked,drop:el('drop').checked};}
function rows(target,reverse,drop) {
  const items=[['doc-1', drop ? 'B':'␠B'],['doc-2','D']];
  if (reverse) items.reverse();
  el(target).replaceChildren(...items.map(([id,val],n)=>{
    const li=document.createElement('li'), mark=document.createElement(drop && id==='doc-1'?'b':'span');
    li.append((n+1)+'  '+id);mark.textContent=val;li.append(mark);return li;
  }));
}
function line(r) {
  const finding=r.report.issues[0];
  return (r.reverse ? (zh?'倒序':'reversed') : (zh?'原序':'original order'))+' · '+
    (r.drop?(zh?'去空格':'space removed'):(zh?'留空格':'space kept'))+' → '+r.report.status+
    (finding ? (zh?'，待查行 ':' · candidate ')+finding.line+(zh?' 对应原行 ':' → original ')+finding.first.line:'');
}
function feedback() {
  if (!result) return '';
  return ['Batch Proof 0.9.0 / Pyodide '+result.version,previous && line(previous),line(result)].filter(Boolean).join('\n');
}
function render() {
  const opts=settings();
  document.documentElement.lang=zh?'zh-CN':'en';
  document.title=t('head')+' · Batch Proof';
  el('language').textContent=zh?'English':'中文';
  for (const elem of document.querySelectorAll('[data-t]')) elem.textContent=t(elem.dataset.t);
  el('lighter').href='../receipts.html?case=unexpected'+(zh?'&lang=zh':'');
  el('replay').hash=zh?'中文':'';
  rows('left',false,false);rows('right',opts.reverse,opts.drop);
  for (const id of ['reverse','drop','run']) el(id).disabled=waiting;
  el('run').textContent=t(waiting?(ready?'busy':'wait'):'run');
  el('summary').hidden=!result;el('alt').hidden=!failed;
  el('network').textContent=ready?(zh?'已加载 Pyodide ':'Running Pyodide ')+ready:t('loading');
  el('state').dataset.flag=failed?'error':result?.report.status||'';
  el('copied').textContent='';el('manual').hidden=true;
  if (!result) {
    el('state').textContent=failed?t('error'):waiting?el('run').textContent:t('empty');
    el('explain').textContent=t(failed?'trouble':waiting?'standby':previous?'altered':'hint');
    return;
  }
  const report=result.report, issue=report.issues[0];
  el('state').textContent=report.status+' · exit '+result.code;
  el('explain').textContent=issue ?
    (zh?'两条题号都能配对。待查文件第 '+issue.line+' 行对应原文件第 '+issue.first.line+' 行。哈希相同，但 B 前少了一个空格。':'Both IDs match. Candidate line '+issue.line+' maps to original line '+issue.first.line+'. The hash matches, but the space before B is gone.') :
    (zh?'按题号配对后，两条记录的参数都相同。':'After matching by ID, both records have identical arguments.');
  el('raw').textContent=JSON.stringify(report,null,2);
  el('comparison').textContent=previous?(zh?'上一次 · ':'Previous · ')+line(previous):'';
  el('manual').value=feedback();el('manual').setAttribute('aria-label',t('copy'));
  const params=new URLSearchParams({title:zh?'两条日志的试跑反馈':'Two-row replay feedback', body:feedback()+'\n\n'+(zh?'我的预期和实际观察（只写公开样例）\n':'What I expected and what I saw (public example only)\n')});
  el('issue').href='https://github.com/shizhen-yi/batch-proof/issues/new?'+params;
}
function stop() {
  clearTimeout(timer); if (worker) worker.terminate();
  worker=null;ready=false;failed=true;waiting=false;result=null;render();
}
el('run').onclick=()=>{
  if (waiting) return;
  const opts=settings();
  if (result) previous=result;
  waiting=true;result=null;failed=false;render();
  try {
    if (!worker) worker=new Worker('worker.js',{type:'module'});
    worker.onmessage=({data})=>{
      clearTimeout(timer);
      if (data.failed || !['review','aligned'].includes(data.report?.status) || data.report?.matched!==2) return stop();
      waiting=false;ready=data.version;result={...opts,...data};render();
      if (matchMedia('(max-width:730px)').matches) el('explain').scrollIntoView({block:'nearest'});
    };
    worker.onerror=stop;
    timer=setTimeout(stop,60000);
    worker.postMessage(opts);
  } catch {stop();}
};
for(const key of ['reverse','drop']) el(key).onchange=()=>{
  if(result) previous=result;
  result=null;failed=false;render();
};
el('language').onclick=()=>{
  zh=!zh;
  const url=new URL(location.href);url.searchParams.set('lang',zh?'zh':'en');
  history.replaceState(null,'',url);render();
};
el('copy').onclick=async()=>{
  const snapshot=result;
  if(!snapshot)return;
  try {
    await navigator.clipboard.writeText(feedback());
    if (snapshot===result) el('copied').textContent=zh?'已复制，尚未发送。':'Copied. Nothing has been posted.';
  } catch {
    if (snapshot===result){el('manual').hidden=false;el('manual').select();}
  }
};
render();el('lab').hidden=false;
