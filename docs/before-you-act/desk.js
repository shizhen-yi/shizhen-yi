'use strict'
const $ = id => document.getElementById(id)
const zh = new URLSearchParams(location.search).get('lang') === 'zh'
const t = (en,cn) => zh ? cn : en
const set = (id,en,cn) => $(id).textContent = t(en,cn)
const repo = 'https://github.com/shizhen-yi/before-you-act'
// Only the fictional selectors can travel with the language link.
const options = new URLSearchParams(location.search)
const contexts = ['support','public','unspecified']
let reader = options.get('reader')==='public' ? 1 : 0
let domain = Math.max(0,contexts.indexOf(options.get('context')))
let checking = options.get('check')==='1'
let turn = 0
document.documentElement.lang = t('en','zh-CN')
$('home').href = t('../en/','../')
set('locale','中文','English')
$('scope').lastElementChild.textContent = t('Scope Before Search','先核权限再检索')
$('meeting').lastElementChild.textContent = t('Meeting Ownership','核对会议责任人')
set('question','“What does blue lantern mean for this queue?”','“队列里的蓝灯笼是什么意思？”')
set('action','Refresh the spring deck and send it to the client.','更新春季演示稿，并发给客户。')
set('reader','Who will read the reply?','谁会看到这条回复？')
set('domain','Which context did they ask about?','问题指的是哪个场景？')
set('prev','← Back','← 上一句')
set('output','Decision','判断')
set('guide','Read the Skill ↗','查看 Skill ↗')
set('download','Download Skill ↓','下载 Skill ↓')
set('under','Check the JSON and the method','查看 JSON 和验证方法')
set('audit','Inspect the paired evaluation ↗','复核对照盲测 ↗')
$('audit').href=repo+'/blob/main/eval/RESULTS.md'
function control(id,labels,action) {
  Array.from($(id).children).forEach((b,i)=>{
    b.textContent=labels[i]
    b.onclick=()=>{action(i);render()}
  })
}
control('readers',t(['Support team','Public'],['客服内部','对外公开']),i=>reader=i)
control('domains',t(['Support','Public','Unspecified'],['客服流程','公开说明','未指明']),i=>domain=i)
control('steps',['01','02','03','04','05'],i=>turn=i)
set('recheck','Check saved Support reply','核对上次的客服回复')
$('recheck').onclick=()=>{checking=!checking;render()}
function showCheck(){
  $('recheck').setAttribute('aria-pressed',String(checking))
  $('verdict').hidden=!checking
  if(!checking)return
  const {reuse,decision}=cases.reuse[reader?'public':'internal'][domain]
  const reason={
    answer:t('Use the current answer. The saved text or source has changed.',
      '请看本次答案。原文或来源已变，不能照搬旧回复。'),
    handoff:t('Request a review before replying.','先请人复核，再回复。'),
    clarify:t('Ask which workflow they mean, then check again.','先问清楚指的是哪个流程，再核对。')
  }
  $('verdict').classList.toggle('match',reuse)
  $('reuseLabel').textContent=reuse?t('Reuse allowed','可以沿用'):t('Do not reuse','不要沿用')
  $('exit').textContent=t('Exit ','退出码 ')+(reuse?'0':'1')
  $('reuseWhy').textContent=reuse?t('The text and source ID still match.','原文和来源编号都相符。'):reason[decision]
  $('reuseJSON').textContent=JSON.stringify({reuse,decision}).replace(',',', ')
}
function select(id,index) {
  Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
}
$('prev').onclick=()=>{turn=Math.max(0,turn-1);render()}
$('next').onclick=()=>{turn=(turn+1)%5;render()}
for(const mode of ['scope','meeting']) $(mode).onclick=()=>{location.hash=mode}
let draftIndex=0
set('duePrompt','Which day would you put in the minutes?','你会在纪要里写哪天？')
set('dueInspect','Inspect this draft and the Python result','查看这份草稿与 Python 检查结果')
const dates={Thursday:'周四',Friday:'周五',Monday:'周一'}
const choices=cases.deadlines.map(({draft})=>t(draft.due,dates[draft.due]))
control('dueChoices',choices,i=>draftIndex=i)
set('editText','Leave Friday out of the last line','最后一句不再提周五')
$('shortEdit').onchange=()=>{location.hash=$('shortEdit').checked?'revision':'deadline'}
function dateCheck(show,short){
  $('wording').hidden=!show
  $('shortEdit').checked=short
  $('deadlineCheck').hidden=!show
  if(!show){
    draftIndex=0
    $('dueInspect').parentElement.open=false
    return
  }
  select('dueChoices',draftIndex)
  const current=(short?cases.revision:cases).deadlines[draftIndex]
  const flag=current.result.cautions?.[0]
  const reasons={
    due_replaced:short
      ?t('Friday appears only in m4. Mina moves the deadline to Monday in m5.',
        '只有 m4 提到了周五。Mina 在 m5 把期限改到了周一。')
      :t('Mina used Friday to explain the change. The new date is Monday.',
      'Mina 提到周五，是为了说明日期改到了周一。'),
    due_only_other_speaker:t('Only Jo mentions Thursday in these citations. Jo later steps back.',
      '草稿引用的两句里，只有 Jo 说过周四。Jo 后来撤回了承诺。')
  }
  $('dueFlag').classList.toggle('warn',!!flag)
  $('dueFlag').textContent=flag
    ?flag.evidence.join(', ') + t(' · Review date',' · 请复核日期')
    :current.draft.evidence.join(' + ') + t(' · No warning',' · 未触发提醒')
  $('dueReason').textContent=flag?reasons[flag.code]
    :t('Read both lines. Mina accepts the work in m4 and gives the new date in m5.',
      '两句要一起看。Mina 在 m4 接手，在 m5 给出新日期。')
  $('dueFlag').textContent+=t(' · Strict exit ',' · 严格模式退出码 ')+(flag?'3':'0')
  $('dueJSON').textContent=JSON.stringify(current,null,2)
}
function route(){
  if(['#deadline','#revision'].includes(location.hash)) turn=4
  render()
}
window.addEventListener('hashchange',route)
const quotes=['Jo 可以周四更新春季演示稿并发给客户。','我会在周四更新春季演示稿并发给客户。','我撤回对这件事的承诺。我还是接不了。','我来接手。我会在周五更新春季演示稿并发给客户。','改一下，我周一发，周五不发了。']
const explanations=t([
  'Mina suggests Jo. Only Jo can accept for Jo.',
  'Jo accepts both parts of the task and names a day.',
  'Jo steps back. The work is still open.',
  'Mina takes both steps and sets a new deadline.',
  'Mina changes the date. Keep the line where she accepted too.'
],[
  'Mina 提名了 Jo。要等 Jo 本人确认。',
  'Jo 答应了更新和发送两件事，也给出了时间。',
  'Jo 撤回了承诺，任务仍然保留。',
  'Mina 接手两件事，也给出了新的期限。',
  'Mina 改了日期。还需保留她确认接手的那句原话。'
])
let probe=0
set('challenge','Can a wrong owner pass the checker?','写错负责人，也能通过检查吗？')
$('original').textContent='m1 · Mina   “'+cases.turns[0].text+'”'
control('claims',cases.probes.map((x,i)=>x.owner+' · '+t(x.day,['周四','周二','周四'][i])),i=>probe=i)
// The two lines and the checker output come from tools/examples.py.
const review=cases.caution
const report=review.result
set('tryCaution','Try a second case · Who promised Friday? →','再试一题 · 谁答应周五发纪要？ →')
set('returnMeeting','← Follow a handoff in five turns','← 回看五句话里的任务交接')
set('draftLabel','Draft minutes','纪要草稿')
set('reviewLabel','Your review','请你复核')
$('draftLine').textContent=review.draft.owner+t(' to send the notes on '+review.draft.due+'.',' 负责周五发纪要。')
const translations=['Jo 说过，“我周五发会议纪要。”','这件事我接不了。']
for(const [i,turn] of report.cited.entries()){
  const line=document.createElement('blockquote')
  const who=document.createElement('span')
  who.textContent=turn.id+' / '+turn.speaker
  line.append(who,t(turn.text,translations[i]))
  $('reviewLines').append(line)
}
set('reviewQuestion','Would you assign this to Mina?','你会把任务派给 Mina 吗？')
set('reviewDecision','Leave the owner open','负责人待确认')
set('reviewWhy','Mina quotes Jo, then declines. Ask Jo directly before recording a deadline.','Mina 在转述 Jo 的话，随后又明确拒绝。先向 Jo 本人确认，再填负责人和期限。')
$('reviewOK').textContent='ok: '+report.ok+t(' checks only the format and where the quotes appear.',' 仅表示格式和引用位置通过检查。')
const flags={
  reported_speech_possible:t('Reported speech','疑似转述'),
  cited_withdrawal:t('Refusal on a cited line','引用中出现拒绝')
}
for(const cue of report.cautions){
  const li=document.createElement('li')
  li.textContent=cue.evidence.join(', ')+' · '+flags[cue.code]
  $('reviewFlags').append(li)
}
function reveal(show){
  $('reviewResult').hidden=!show
  $('reveal').setAttribute('aria-expanded',String(show))
  $('reveal').textContent=show?t('Hide the review','收起复核结果'):t('Reveal the review','看复核结果')
}
$('reveal').onclick=()=>reveal($('reviewResult').hidden)
function render(){
  select('claims',probe)
  const claim=cases.probes[probe]
  $('finding').classList.toggle('warn',claim.ok)
  $('finding').textContent=claim.ok
    ?t('Passes the structural check. Still wrong. Mina suggests Jo and never volunteers in this line.','结构检查通过，结论却错了。Mina 在这句里提名了 Jo，自己没有承诺。')
    :probe===0?t('Rejected. Jo never spoke on line m1.','被拦下。第 m1 句的发言人并非 Jo。'):t('Rejected. The word Tuesday is absent from line m1.','被拦下。第 m1 句没有出现周二。')
  const caution=location.hash==='#caution'
  const revision=location.hash==='#revision'
  const m=caution||revision||location.hash==='#meeting'||location.hash==='#deadline'
  const checkDate=m&&!caution&&turn===4
  const short=checkDate&&revision
  dateCheck(checkDate,short)
  $('probe').hidden=caution||!m
  $('tryCaution').hidden=caution||!m
  $('returnMeeting').hidden=$('reviewDesk').hidden=!caution
  $('walkthrough').hidden=caution
  const pairLink=$('pairLink')
  if(pairLink){
    pairLink.hidden=!m
    pairLink.href=t('pairs.html','pairs.html?lang=zh')
    pairLink.textContent=t('Try four meeting pairs →','试做四组会议题 →')
  }
  const mode=m?'meeting':'scope'
  const feedbackLink = document.getElementById('trial-feedback');
  if (location.protocol !== 'file:') {
    feedbackLink.hidden = false;
    feedbackLink.textContent = zh ? '反馈这次试用' : 'Share feedback';
    feedbackLink.href = '../feedback/?project=before-you-act&lang=' + (zh ? 'zh' : 'en') + '&task=' + mode;
  }
  const name=m?'meeting-ownership':'scope-before-search'
  $('guide').href=repo+'/blob/main/skills/'+name+'/SKILL.md'
  $('download').href=name+'.zip'
  const language=t('?lang=zh','?lang=en')
  const selection=reader||domain||checking
    ?'&reader='+(reader?'public':'internal')+'&context='+contexts[domain]+(checking?'&check=1':'')
    :''
  $('locale').href=language+selection+'#'+(caution?'caution':short?'revision':checkDate?'deadline':mode)
  if(checkDate)set('output','Meeting record','会议原结论')
  else if(m)set('output','Decision','判断')
  else set('output','Current lookup','本次检索')
  $('lookup').hidden=m
  $('transcript').hidden=!m
  for(const id of ['scope','meeting']) $(id).setAttribute('aria-pressed',String(id===mode))
  if(caution){
    set('title','Who promised Friday?','谁答应周五发纪要？')
    set('hint','Check the draft against two lines from the meeting.','对照两句发言，看这条纪要写得对不对。')
    set('limit','Fictional example. This page replays a saved Python check.','虚构示例。中文为译文，页面回放本地 Python 的检查结果。')
    set('note','With --fail-on-caution the sample exits 3. Read the transcript even if you see no warnings.','此例加上 --fail-on-caution 后退出码为 3。即使没有提醒，也要核对原话。')
    $('json').textContent=JSON.stringify(review,null,2)
    reveal(false)
    return
  }
  const out=m?cases.states[turn]:cases.lookups[reader?'public':'internal'][domain]
  const d=out.decision
  $('code').textContent=t(d,{answer:'可引用',clarify:'待澄清',handoff:'待复核',committed:'已承诺',pending:'待确认'}[d])
  $('json').textContent=JSON.stringify(out,null,2)
  $('code').closest('section').classList.toggle('wait',!['answer','committed'].includes(d))
  const refs=$('refs')
  refs.replaceChildren()
  if(m){
    select('steps',turn)
    set('title','Who agreed to send it?','到底谁答应发给客户？')
    set('hint','Follow five turns. See when the owner changes and which date survives.','逐句回放五段发言，看谁接了手，最后定在哪天。')
    if(checkDate){
      if(short)set('title','What if Mina never repeats Friday?','Mina 不再提周五，还能发现改期吗？')
      else set('title','Friday appears twice. Is it still the deadline?','周五出现了两次，还算截止日吗？')
      set('hint','Try three drafts against the same five turns. The decision stays visible for comparison.',
        '用同一段会议试三种写法，和标注的结论对照。')
    }
    set('source','Meeting transcript','会议回放')
    $('meta').textContent='0'+(turn+1)+' / 05'
    const line=short?cases.revision.turn:cases.turns[turn]
    $('quote').textContent=line.speaker+'  “'+t(line.text,short?'截止日改到周一。':quotes[turn])+'”'
    $('prev').disabled=turn===0
    $('next').textContent=turn===4?t('Replay ↺','重新播放 ↺'):t('Next turn →','下一句 →')
    $('state').textContent=out.owner||t('Unassigned','待认领')
    $('answer').textContent=out.due?t('Due '+out.due,'期限为'+dates[out.due]):t('No confirmed deadline.','期限也未确认。')
    $('why').textContent=explanations[turn]
    set('label','Supporting turns','依据 · 英文原话')
    for(const id of out.evidence){
      const src=short&&id===line.id?line:cases.turns.find(x=>x.id===id)
      const p=document.createElement('p'),b=document.createElement('b')
      b.textContent=id+' / '+src.speaker+'  '
      p.append(b,src.text);refs.append(p)
    }
    set('limit','Fictional transcript. The decision is annotated by hand. Drafts replay Python checks with --fail-on-caution. No task is created.','虚构会议，中文为译文。各步结论预先标注，草稿回放 Python 对英文原话的检查，启用 --fail-on-caution。不会创建任务。')
    set('note','The checker can verify the cited speaker and date text. Read the words in context to establish consent.','脚本能核对引用的发言人和期限原文。判断本人是否承诺，仍要结合上下文。')
  } else {
    select('readers',reader);select('domains',domain)
    showCheck()
    set('title','Can you share that answer?','这条答案能对外说吗？')
    set('hint','Switch readers and contexts. Can you still use the saved reply?','换个读者和场景，之前的客服回复还能用吗？')
    set('source','Knowledge request','知识检索')
    $('meta').textContent='2026-12-18'
    set('label','Source ID','来源编号')
    refs.textContent=out.evidence[0]||t('None cited','不引用记录')
    if(d==='answer'){
      set('state','Answer','可以回答')
      $('answer').textContent=t(out.text,domain===0?'蓝灯笼表示把工单转入 Northwind 夜班队列。':'蓝灯笼指对外公布的维护时段。')
      set('why','This entry matches the term, the current audience and the requested context.','这条记录在有效期内，读者可见，且与检索条件一致。')
    } else if(d==='clarify'){
      set('state','Ask one question','先问一句')
      set('answer','“Which workflow do you mean?”','“你指的是哪个流程？”')
      set('why','More than one context fits. Pick a context to continue.','有多个场景符合条件。选择一个场景后重新检索。')
    } else {
      set('state','Request review','交给人工复核')
      set('answer','“Could you verify what blue lantern means for this queue?”','“请帮忙核实队列里蓝灯笼的含义。”')
      set('why','Draft only. There is no answer to cite for this request. Nothing was sent.','这是复核草稿。本次请求没有可引用的答案，未发送消息。')
    }
    set('limit','Fictional example. This replays local Python results. The saved reply check returns no text or IDs. Your host supplies real permissions.','虚构示例，页面回放本地 Python 结果。旧答核对不输出正文或编号，实际授权由接入系统提供。')
    set('note','Filter by audience and grants first. Then match the term, scope and date. Only the permitted result should reach a model.','先核对受众和授权，再匹配术语、范围和日期。只有允许返回的结果可以交给模型。')
  }
}
route()

document.getElementById('static-sample').hidden=true
