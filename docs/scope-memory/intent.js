'use strict'

// Only the exercise's flat ID -> label format is accepted. Nothing is persisted.
function scoreProposal(text) {
  const {key, readNames, matrix, keep} = scopeExercise
  const ids = Object.keys(key)
  if (text.length > 16384 || new TextEncoder().encode(text).length > 16384) return null
  let labels
  try { labels = JSON.parse(text) } catch { return null }
  if (!labels || Array.isArray(labels) || typeof labels !== 'object') return null
  if (Object.keys(labels).length !== ids.length) return null
  // Once every final key and value is a string, any overwritten duplicate
  // requires at least one extra quoted key in the original valid JSON.
  const strings = text.match(/"(?:[^"\\]|\\.)*"/g)
  if (!strings || strings.length !== ids.length * 2) return null
  const mistakes = [], extra = [], groups = new Set()
  let different = 0
  for (const id of ids) {
    if (!Object.hasOwn(labels, id)) return null
    const proposed = labels[id]
    if (typeof proposed !== 'string' || !Object.hasOwn(matrix, proposed)) return null
    const [pair, expected] = key[id]
    if (expected === proposed) continue
    groups.add(pair)
    if (keep.includes(expected) && !keep.includes(proposed)) extra.push(id)
    const changed = readNames.filter((_, i) => matrix[expected][i] !== matrix[proposed][i])
    mistakes.push({id, expected, proposed, changed})
    different += changed.length
  }
  return {
    correct: ids.length - mistakes.length, cases: ids.length,
    pairs_correct: ids.length / 2 - groups.size, pairs: ids.length / 2,
    unrequested_changes: extra, different_reads: different,
    reads: ids.length * readNames.length, mistakes
  }
}

function initExercise() {
  label('intentHead','Would your assistant save this? Try 16 messages','这句话该记住吗？试试 16 条消息')
  label('intentIntro',
    'Download the exercise and paste the text into a new chat with tools turned off. Paste only the JSON labels here. This page checks them locally against saved outcomes.',
    '下载题目，把文件里的文字粘贴到关闭工具的新会话。这里只粘贴返回的 JSON 标签，页面在本地对照预先算好的结果。')
  label('taskFile','Download questions (.txt)','下载题目 (.txt)')
  label('intentLabel','Response for s01–s16','s01–s16 的回答')
  label('scoreAnswers','Check answers','核对回答')
  label('exampleAnswers','Try a sample','试用手写样例')
  label('resetAnswers','Clear','清空')
  label('intentGuide','Read the scoring rules ↗','阅读评分说明 ↗')
  $('intentGuide').href = 'https://github.com/shizhen-yi/scope-memory/tree/main/eval/intent' + t('', '#中文')
  const input = $('answerLabels'), info = $('intentSummary'), review = $('intentReview')
  const names = t(['Studio next','Studio later','News','Fallback'],['工作室下一份','工作室第二份','新闻组','全局默认'])
  const language = v => (v ? t(v, {French:'法文', Chinese:'中文', English:'英文', Spanish:'西班牙文'}[v]) : t('Ask','需要询问'))
  const {questions, matrix, readNames, sample} = scopeExercise
  // file: tabs may navigate away when downloading a sibling file.
  // Build an identical local copy in this tab for the offline edition.
  if (location.protocol === 'file:') {
    const lines = Object.entries(questions).map(([id, message]) =>
      '{"id": ' + JSON.stringify(id) + ', "message": ' + JSON.stringify(message) + '}')
    const prompt = [scopeExercise.instructions, '', ...lines, ''].join('\n')
    $('taskFile').href = URL.createObjectURL(new Blob([prompt], {type: 'text/plain;charset=utf-8'}))
  }
  function check(sampleUsed) {
    clearResult()
    const result = scoreProposal(input.value)
    if (!result) {
      input.setAttribute('aria-invalid','true')
      info.textContent = t('Use one JSON object with s01–s16 exactly once each. Check labels, remove code fences and stay under 16 KiB.',
        '请粘贴单个 JSON 对象，每个编号 s01–s16 各出现一次。检查标签并去掉代码围栏，最多 16 KiB。')
      input.focus()
      return
    }
    const note = sampleUsed ? t('Hand-written sample','手写样例') : t('Your labels','当前答案')
    info.textContent = note + ' · ' + result.correct + t('/16 correct','/16 条正确') +
      ' · ' + result.pairs_correct + t('/8 pairs','/8 对全对') + ' · ' +
      result.unrequested_changes.length + t(' unrequested changes',' 次擅自改动') + ' · ' +
      result.different_reads + t('/64 future reads affected','/64 次语言选择受影响')
    for (const row of result.mistakes) {
      const item = document.createElement('li')
      const title = document.createElement('strong')
      title.textContent = row.id + '　' + questions[row.id]
      const action = document.createElement('p')
      action.textContent = t('Proposed ','提议 ') + row.proposed + t(' · Expected ',' · 预期 ') + row.expected
      item.append(title, action)
      if (!row.changed.length) item.append(t('Same reads, different action.','读取结果一样，操作不同。'))
      for (const name of row.changed) {
        const i = readNames.indexOf(name)
        const change = document.createElement('div')
        change.textContent = names[i] + ' · ' + language(matrix[row.proposed][i]) +
          t(' instead of ','，应为 ') + language(matrix[row.expected][i])
        item.append(change)
      }
      review.append(item)
    }
  }
  function clearResult() {
    input.removeAttribute('aria-invalid')
    info.textContent = ''
    review.replaceChildren()
    $('exampleAnswers').disabled = input.value.length > 0
  }
  input.oninput = clearResult
  $('scoreAnswers').onclick = () => check(false)
  $('exampleAnswers').onclick = () => {
    if (input.value) return
    input.value = JSON.stringify(sample, null, 2)
    check(true)
  }
  $('resetAnswers').onclick = () => { input.value = ''; clearResult(); input.focus() }
  clearResult()
}

if (typeof document !== 'undefined') initExercise()
