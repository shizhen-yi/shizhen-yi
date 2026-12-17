(() => {
  'use strict';
  const projects = {
    'P01': ['智记 / Zhiji', 'zhiji-public'],
    'P02': ['AI PM 产品总监 / AI PM', 'ai-pm-skill'],
    'P03': ['公众号 Creator / WeChat Creator', 'wechat-official-account-creator'],
    'P04+P05': ['Manual Studio', 'manual-studio'],
    'P09': ['纸上见 / Paper Receipts', 'paper-receipts'],
    'P16': ['帧笺 / FrameLog', 'framelog'],
    'P07': ['Batch Proof', 'batch-proof'],
    'P08': ['Signal Cube', 'signal-cube']
  };
  const copy = {
    zh: { back:'← 返回作品索引', eyebrow:'PUBLIC FIELD NOTE · LOCAL ONLY', title:'留下可核验的使用反馈', lede:'选择作品，记下你做了什么、原本期待什么、实际发生了什么。内容只在本页生成，提交前由你亲自确认。', about:'这次反馈关于', project:'作品', step:'哪个环节', action:'你做了什么', expected:'原本期待', actual:'实际发生', reuse:'愿意再用吗', privacyTitle:'只写公开、去身份化的事实', privacy:'不要粘贴姓名、邮箱、手机号、私密链接、客户资料、会议原文、密钥、令牌或任何私人材料。请只描述可公开的操作与结果。', confirm:'我确认这段内容不含私人信息，并同意在提交前自行复核。', preview:'提交前预览', local:'LOCAL DRAFT', copy:'复制反馈', github:'前往 GitHub 新建 Issue', githubNote:'GitHub 页面会打开一个未提交的预填草稿；只有你再次确认并点击 GitHub 的提交按钮，反馈才会公开。', make:'生成本地预览', owner:'维护者：shizhen-yi', stepPh:'例如：导入文稿、修改时间、第四轮判断', actionPh:'只写你实际点击、输入、导出或核对的步骤', expectedPh:'你原本希望它帮你完成什么？', actualPh:'出现了什么结果、限制或意外？', reuseOptions:['请选择','愿意继续用','可能会再用','暂时不会再用'], required:'请先补全必填项，并确认内容不含私人信息。', copied:'已复制到剪贴板。', copyManual:'浏览器限制剪贴板，请从预览框手动复制。', open:'将打开 GitHub 的未提交预填草稿，请在 GitHub 再次复核后决定是否提交。' },
    en: { back:'← Back to gallery', eyebrow:'PUBLIC FIELD NOTE · LOCAL ONLY', title:'Leave verifiable product feedback', lede:'Choose a project and record what you did, what you expected, and what actually happened. The draft is generated only in this page; you review it before sharing.', about:'THIS FEEDBACK IS ABOUT', project:'Project', step:'Which step', action:'What you did', expected:'What you expected', actual:'What happened', reuse:'Would you use it again?', privacyTitle:'PUBLIC, DE-IDENTIFIED FACTS ONLY', privacy:'Do not paste names, emails, phone numbers, private links, client material, meeting transcripts, keys, tokens, or other private content. Describe only public actions and outcomes.', confirm:'I confirm this contains no private information and I will review it before sharing.', preview:'Review before sharing', local:'LOCAL DRAFT', copy:'Copy feedback', github:'Open a new GitHub Issue', githubNote:'GitHub will open an unsubmitted, prefilled draft. The feedback becomes public only if you review it and click GitHub’s submit button.', make:'Generate local preview', owner:'Maintainer: shizhen-yi', stepPh:'Example: import, time change, round four decision', actionPh:'Describe only the steps you actually clicked, entered, exported, or checked', expectedPh:'What did you hope it would help you do?', actualPh:'What result, limit, or surprise did you see?', reuseOptions:['Choose one','I would use it again','Maybe I would use it again','I would not use it again'], required:'Complete the required fields and confirm that no private information is included.', copied:'Copied to clipboard.', copyManual:'Clipboard access was unavailable; copy from the preview box manually.', open:'A prefilled, unsubmitted GitHub draft will open. Review it there before deciding whether to submit.' }
  };
  const q = new URLSearchParams(location.search); let lang = q.get('lang') === 'en' ? 'en' : 'zh';
  const $ = id => document.getElementById(id);
  function t(k){ return copy[lang][k]; }
  const checked = name => document.querySelector('input[name="'+name+'"]:checked')?.value || '';
  function choice(key,value,title,on){
    const el=document.createElement('label'),button=document.createElement('input');
    button.type='radio';button.name=key;button.required=true;button.value=value;button.checked=on;
    el.append(button,document.createTextNode(title));return el;
  }
  function renderText(){
    document.querySelector('.back').href=lang==='en'?'../en/':'../';
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); });
    $('lang').textContent = lang === 'en' ? '中文' : 'EN';
    const previous=checked('reuse');
    $('reuse').replaceChildren(...t('reuseOptions').slice(1).map((v,i)=>choice('reuse',String(i+1),v,String(i+1)===previous)));
  }
  function renderProjects(){
    const ids = Object.keys(projects); const wanted = q.get('project');
    $('project').replaceChildren(...ids.map(id=>choice('project',id,projects[id][0],wanted===id)));
  }
  function draft(){
    const id=checked('project'), p=projects[id], v=id=>$(id).value.trim();
    const title = lang==='en' ? `[Feedback] ${p[0]}` : `【使用反馈】${p[0]}`;
    const body = lang==='en' ? `## Public feedback\n\n- Project: ${p[0]} (${id})\n- Step: ${v('step')}\n- What I did: ${v('action')}\n- Expected: ${v('expected')}\n- Actual: ${v('actual')}\n- Would use again: ${t('reuseOptions')[Number(checked('reuse'))]}\n\n` : `## 公开使用反馈\n\n- 作品：${p[0]}（${id}）\n- 环节：${v('step')}\n- 实际操作：${v('action')}\n- 原本期待：${v('expected')}\n- 实际结果：${v('actual')}\n- 是否愿意再用：${t('reuseOptions')[Number(checked('reuse'))]}\n\n`;
    return {title,body,url:`https://github.com/shizhen-yi/${p[1]}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`};
  }
  const resetPreview=()=>{delete $('github').dataset.blank;$('preview').hidden=true;$('draft').textContent='';$('status').textContent=''};
  $('feedback-form').addEventListener('input',resetPreview);
  $('feedback-form').addEventListener('change',resetPreview);
  $('lang').onclick=()=>{resetPreview();lang=lang==='en'?'zh':'en';renderText();};
  $('feedback-form').onsubmit=e=>{e.preventDefault();$('status').textContent='';if(!e.target.checkValidity()||!$('publicOnly').checked){$('status').textContent=t('required');e.target.reportValidity();return}const d=draft();$('draft').textContent=d.body;$('preview').hidden=false;$('preview').scrollIntoView({behavior:'smooth',block:'start'});};
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').textContent);$('status').textContent=t('copied')}catch{$('status').textContent=t('copyManual')}};
  $('github').onclick=()=>{if(!checked('project')||!checked('reuse'))return;const d=draft();
    if(!$('publicOnly').checked||d.body!==$('draft').textContent||!$('feedback-form').checkValidity()){resetPreview();return}
    let url=d.url;
    if(url.length>6000){
      $('status').textContent=lang==='en'?'Long draft. Copy your text and paste it into a blank issue.':'内容较长，请先复制，再粘贴到空白 Issue 中。';
      if(!$('github').dataset.blank){$('github').dataset.blank='yes';return}
      url=url.split('?')[0];delete $('github').dataset.blank;
    }else $('status').textContent=t('open');
    window.open(url,'_blank','noopener,noreferrer');};
  renderText();renderProjects();
})();
