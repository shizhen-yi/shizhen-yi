'use strict'
const $=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const zh=params.get('lang')==='zh'
const t=(en,cn)=>zh?cn:en
const label=(id,en,cn)=>$(id).textContent=t(en,cn)
const titles=t(['Default','An exception','The next draft','Other project','Conflict','Withdraw','Forget'],['默认','临时要求','下一份','切换项目','冲突','撤回','忘记'])
let mode=params.get('mode')==='set'?'set':'once'
let index=/^[1-7]$/.test(params.get('step')) ? Number(params.get('step'))-1:2
document.documentElement.lang=t('en','zh-CN')
$('home').href=t('../en/','../')
label('locale','中文','English')
label('title','Does “just this once” stick?','“就这一次”，AI 会记多久？')
label('hint','Change one instruction. See what the next report remembers.','只改一句要求，看看下一份周报会用哪种语言。')
label('once','Just this once','只改这一次')
label('set','From now on','以后都改')
$('toggle').setAttribute('aria-label',t('Change the scope of the request','修改要求的适用时间'))
$('back').setAttribute('aria-label',t('Previous step','上一步'))
label('conflict','Try a conflict','遇到冲突')
label('withdraw','Withdraw a setting','撤回设置')
label('forget','Forget & restart','忘记后重启')
label('inspect','Inspect events and the local result','展开事件和本地运行结果')
label('desc','Each event ran in a fresh process. Read IDs advance the clock too. The active list shows surviving IDs. The full example script stays visible even after a simulated deletion.','每个事件都在新进程中运行。读取也会推进时钟。active 列出本次读取后仍然保留的设置编号。虚构的演示剧本始终可见，不属于本地存储。')
label('boundary','A fictional replay from the offline Python tool. No personal preferences are stored. Forgetting affects only the tool’s live store.','虚构案例，回放离线 Python 脚本的运行结果。页面不保存你的偏好。删除仅作用于工具管理的当前存储。')
label('report','See the study ↗','查看盲测 ↗')
label('download','Download Skill ↓','下载 Skill ↓')
const step=n=>{index=n;render()}
for(const m of ['once','set'])$(m).onclick=()=>{mode=m;step(2)}
for(const [id,n] of [['conflict',4],['withdraw',5],['forget',6]])$(id).onclick=()=>step(n)
$('back').onclick=()=>step(Math.max(index-1,0))
$('next').onclick=()=>step((index+1)%7)
titles.forEach((title,i)=>{
  const b=document.createElement('button')
  b.textContent=i+1
  b.title=title
  b.setAttribute('aria-label',(i+1)+' · '+title)
  b.onclick=()=>step(i)
  $('track').append(b)
})
function render(){
  const current=memorySteps[mode][index]
  const r=current.result
  const once=mode==='once'

  const branch=once?t('“English for this report only.”','“只有这份周报用英文。”'):t('“English for all Studio reports from now on.”','“以后工作室的周报都用英文。”')
  const request=[
    t('“Use Chinese for my weekly reports.”','“周报默认写中文。”'),
    branch,t('Last time you said ','上份周报你说了')+branch,
    t('Open a report in the News project.','切到新闻组，写一份周报。'),
    t('Two instructions disagree. English or Spanish?','工作室有两条要求，英文还是西班牙文？'),
    t('“Withdraw the Studio override.”','“撤回工作室的单独设置。”'),
    t('“Forget my report language everywhere.”','“忘记所有项目的周报语言。”')
  ]
  const reasons=[
    t('A global setting applies unless a more specific preference takes precedence.','工作室没有单独设置，沿用全局偏好。'),
    once?t('English is used for this report. The one-time setting is now consumed.','这份报告用英文，一次性设置已用完。'):t('This project keeps English for future reports too.','这份用英文，工作室以后也沿用英文。'),
    once?t('The exception was used on the last report. This one goes back to the global default.','上份周报用掉了这次例外。这一份回到默认的中文。'):t('English is still active for Studio. The global default remains Chinese.','工作室的长期设置依然生效，其他项目的默认语言仍是中文。'),
    t('News has no setting of its own. A Studio instruction cannot change this report.','新闻组没有单独设置。工作室的要求不会影响这份周报。'),
    t('Two live settings at the same scope disagree. Ask which one to keep before drafting.','同一范围有两个有效值，先确认保留哪个，再动笔。'),
    t('Both Studio entries were removed. The earlier global default still applies.','工作室的两条设置都已撤回，更早的全局默认值仍然有效。'),
    t('A new process reopened the store. No language survived. Ask if a language is required.','新进程重新打开存储后，没读到语言偏好。任务需要指定语言时再问。')
  ]
  const project=index===3?t('News','新闻组'):index===4?t('Studio / Digest','工作室 / 摘要'):t('Studio','工作室')
  $('place').textContent=project+'  ·  '+(index===2?t('Next report','下一份周报'):titles[index])
  $('number').textContent='0'+(index+1)+' / 07'
  $('request').textContent=request[index]
  $('value').textContent=r.decision==='use'?t(r.value,r.value==='English'?'英文':'中文'):r.decision==='clarify'?t('Check with me','先问清楚'):t('No preference','没有保留偏好')
  $('value').classList.toggle('pause',r.decision!=='use')
  $('reason').textContent=reasons[index]
  $('proof').textContent=r.evidence.length?t('Source  ','依据  ')+r.evidence.map(n=>'#'+n).join(' + '):t('Live settings · 0','有效设置 · 0')
  if (r.evidence.length===1) {
    const source=memorySteps[mode].flatMap(x=>x.events).find(x=>x.id===r.evidence[0])
    const scope=source.op==='once'?t('one time','仅一次'):source.scope.length?t('Studio','工作室'):t('default','默认')
    $('proof').textContent+=' · '+scope+' '+t(source.value,source.value==='Chinese'?'中文':'英文')
  }
  $('record').textContent=JSON.stringify({events:memorySteps[mode].slice(0,index+1).flatMap(x=>x.events),result:r,active:current.active},null,2)
  $('back').disabled=index===0
  $('next').textContent=index===6?t('Replay ↺','从头回放 ↺'):t('Next →','下一步 →')
  Array.from($('track').children).forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'))
  for(const m of ['once','set'])$(m).setAttribute('aria-pressed',String(m===mode))
  updateAddress()

}

// Replay a separate fictional store. These responses came from the CLI.
const savedClock = {
  "en": {
    "peek": [
      {
        "clock": 2
      },
      {
        "clock": 3
      },
      {
        "clock": 4
      }
    ],
    "read": [
      {
        "decision": "use",
        "value": "detailed",
        "evidence": [
          2
        ]
      },
      {
        "decision": "use",
        "value": "brief",
        "evidence": [
          1
        ]
      }
    ]
  },
  "zh": {
    "peek": [
      {
        "clock": 2
      },
      {
        "clock": 3
      },
      {
        "clock": 4
      }
    ],
    "read": [
      {
        "decision": "use",
        "value": "详细",
        "evidence": [
          2
        ]
      },
      {
        "decision": "use",
        "value": "简短",
        "evidence": [
          1
        ]
      }
    ]
  }
}
const sample = savedClock[zh?'zh':'en']
let reads=0, peeks=0
label('clockHeading','Which settings would a read or deletion affect?','读一次或删一次，会影响哪些设置？')
label('setup','Separate example · #1 Keep drafts brief. #2 Make just the next draft detailed. Try checking the ID twice, then read the preference.','独立练习 · #1 默认写简短版。#2 只把下一份写详细。先查两次编号，再读取偏好。')
label('peek','Check ID','查编号')
label('read','Read preference','读取偏好')
label('reset','Reset','重置')
label('caveat','Saved results from a fictional store. An ID alone cannot prove which action ran or recover a lost reply.','回放虚构存储的运行结果。仅凭编号无法证明具体执行了哪一步，也找不回丢失的回复。')
label('usage','Set up a practice store ↗','在本地新建练习存储 ↗')
$('usage').href='https://github.com/shizhen-yi/scope-memory/blob/main/'+t('README.md#start-with-a-disposable-store','README.zh-CN.md#换进程再读一次')

function updateAddress(){
  const feedbackLink = document.getElementById('trial-feedback');
  if (location.protocol !== 'file:') {
    feedbackLink.hidden = false;
    feedbackLink.target = $('intent').open ? '_blank' : '_self';
    feedbackLink.rel = 'noopener noreferrer';
    feedbackLink.textContent = zh ? '反馈这次试用' : 'Share feedback';
    feedbackLink.href = '../feedback/?project=scope-memory&lang=' + (zh ? 'zh' : 'en') + '&task=' + ($('intent').open ? 'intent' : mode);
  }
  const url=lang=>'?lang='+lang+'&mode='+mode+'&step='+(index+1)+($('intent').open?'#intent':$('clock').open?'#clock':'')
  $('locale').href=url(t('zh','en'))
  if(location.protocol.startsWith('http'))history.replaceState(null,'',url(t('en','zh')))
}
const previews=[{"read":{"clock":2,"id":3,"op":"read","decision":"use","evidence":[2],"consume_once":true,"expired":0,"removed":0,"scopes":0},"withdraw":{"clock":2,"id":3,"op":"withdraw","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":1,"scopes":1},"forget":{"clock":2,"id":3,"op":"forget","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":2,"scopes":2}},{"read":{"clock":3,"id":4,"op":"read","decision":"use","evidence":[1],"consume_once":false,"expired":0,"removed":0,"scopes":0},"withdraw":{"clock":3,"id":4,"op":"withdraw","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":0,"scopes":0},"forget":{"clock":3,"id":4,"op":"forget","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":1,"scopes":1}},{"read":{"clock":4,"id":5,"op":"read","decision":"use","evidence":[1],"consume_once":false,"expired":0,"removed":0,"scopes":0},"withdraw":{"clock":4,"id":5,"op":"withdraw","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":0,"scopes":0},"forget":{"clock":4,"id":5,"op":"forget","decision":null,"evidence":[],"consume_once":false,"expired":0,"removed":1,"scopes":1}}]
label('trialRead','Read this draft','读取草稿偏好')
label('trialWithdraw','Withdraw for drafts','撤销草稿设置')
label('trialForget','Forget this key','全范围忘记此项')
label('rawTitle','Show the three preview reports','查看三份预览结果')
function updatePreview(){
  const {read,withdraw,forget}=previews[reads]
  label('impactTitle','Preview event #'+read.id+' · No changes saved','试算第 '+read.id+' 步 · 预览不改变记录')
  label('readImpact',read.consume_once?'Would use up the one-time setting.':'Would use the default.',
    read.consume_once?'会用掉一次性设置。':'会使用全局默认。')
  label('withdrawImpact',withdraw.removed?'Would clear the one-time setting only.':'Nothing left at this scope.',
    withdraw.removed?'只清掉这条一次性设置。':'当前范围已没有设置可撤销。')
  label('forgetImpact',forget.scopes===2?'Would clear both settings, including the default.':'Would clear the remaining default.',
    forget.scopes===2?'会清掉两条，包含全局默认。':'会清掉剩下的全局默认。')
  $('rawImpact').textContent=Object.values(previews[reads]).map(x=>JSON.stringify(x,null,2)).join('\n\n')
}
function receipt(header,message){
  updatePreview()
  $('receipt').textContent=header
  $('effect').textContent=message
  $('read').disabled=reads===sample.read.length
}
function resetTrial(){
  reads=0
  peeks=0
  receipt(t('Waiting for a read','等待第一次读取'),t('The exception is still available.','一次性设置还在。'))
}
$('peek').onclick=()=>{
  const id=sample.peek[reads]
  peeks+=1
  receipt(t('Check ','第 ')+peeks+t(' · ',' 次查询 · ')+JSON.stringify(id),
    reads===0?t('No read yet. The detailed draft is still available.','还没读取，下一份仍然会写详细。'):
    t('No event added. The one-time setting was already used.','没有增加事件。之前的一次性设置已经用过了。'))
}
$('read').onclick=()=>{
  if(reads===sample.read.length)return
  const answer=sample.read[reads++]
  const id=sample.peek[reads].clock
  peeks=0
  receipt('#'+id+' · '+answer.value+t(' · from #',' · 依据 #')+answer.evidence[0],
    reads===1?t('This read used the exception. Read again to see the default.','本次读取用掉了临时设置。再读一次，看看默认值。'):
    t('The original default is back. Reset to try again.','恢复了原来的默认值。重置后可以重试。'))
}
$('reset').onclick=resetTrial
$('intent').open=location.hash==='#intent'
$('intent').ontoggle=updateAddress
$('clock').open=location.hash==='#clock'
$('clock').ontoggle=updateAddress
resetTrial()
render()
$('static-sample').hidden=true
$('interactive').hidden=false
if($('clock').open)requestAnimationFrame(()=>$('clock').scrollIntoView({block:'center'}))
if($('intent').open)requestAnimationFrame(()=>$('intent').scrollIntoView({block:'start'}))
