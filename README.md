# Zack Shi · AI Product Manager

I build tools for the moment someone has to sign off on AI work. Pick a case, change one detail and see which decision holds up.

[English portfolio](https://shizhen-yi.github.io/shizhen-yi/en/) · [中文作品集](https://shizhen-yi.github.io/shizhen-yi/) · [Agent Skills](#agent-skills) · [Install one Skill](SKILLS.md)

**01　[AI PM Skill](https://github.com/shizhen-yi/ai-pm-skill)**　The pilot saves 959 a month against a target of 950. Would you sign the release draft?<br>
[Review the draft →](https://shizhen-yi.github.io/shizhen-yi/ai-pm/sign-off.html?lang=en) · [Try 159 reviews →](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=en#lab) · [Get both exercises offline](https://github.com/shizhen-yi/ai-pm-skill/releases/tag/review-lab-v2)<br>
[这份发布稿，你签吗？](https://shizhen-yi.github.io/shizhen-yi/ai-pm/sign-off.html?lang=zh) · [多复核一件，还能达标吗？](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=zh#lab)

**02　[Evidence Skills](https://github.com/shizhen-yi/evidence-skills)**　The report got net sales right. Growth is off by 28.1 percentage points.<br>
[Find the wrong baseline →](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/) · [净额对了，增幅错在哪？](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh)

**[Batch Proof](https://github.com/shizhen-yi/batch-proof)**　Four OpenAI Batch requests. One failed. Which one has no receipt?<br>
[Try the four rows →](https://shizhen-yi.github.io/shizhen-yi/batch-proof/receipts.html?case=errors) · [Check JSONL offline](https://github.com/shizhen-yi/batch-proof/releases/latest) · [Simulate a mix-up with 50,000 matching IDs](https://github.com/shizhen-yi/batch-proof/blob/main/docs/run-mixup.md)<br>
[动手找出缺回执的那一条 →](https://shizhen-yi.github.io/shizhen-yi/batch-proof/receipts.html?case=errors&lang=zh) · [离线核对错批](https://github.com/shizhen-yi/batch-proof/blob/main/examples/receipts/TRY.md#中文) · [模拟实验里，为什么 5 万个 ID 全对，仍有 5 千条旧答案？](https://github.com/shizhen-yi/batch-proof/blob/main/docs/run-mixup.md#中文)

**Community contributions**

- **Pinbench** · Five merged PRs. [Two processes could claim the same run name (#53)](https://github.com/ocarlsen/pinbench/pull/53). In a paired macOS test, both held the lock at once in **450/500** trials before the fix and **0/500** after. Counts depend on timing. [维护者点评同名运行的复现与测试](https://github.com/ocarlsen/pinbench/pull/53#issuecomment-7889960097)<br>
  Earlier fixes covered [swapped judge inputs](https://github.com/ocarlsen/pinbench/pull/44), [missing budget reserves](https://github.com/ocarlsen/pinbench/pull/45), [results from the wrong run](https://github.com/ocarlsen/pinbench/pull/48) and [overwritten batch receipts](https://github.com/ocarlsen/pinbench/pull/50). [维护者确认前三份贡献解决了 #27](https://github.com/ocarlsen/pinbench/pull/48#issuecomment-7881266849)<br>
  [Replay the receipt race in #50](https://shizhen-yi.github.io/shizhen-yi/batch-proof/same-name.html) · [重放 #50 的同名运行，看哪份回执会被覆盖](https://shizhen-yi.github.io/shizhen-yi/batch-proof/same-name.html?lang=zh)
- **SnapKitLab** · [Merged fix and tests #1](https://github.com/snapkitlab/snapkitlab/pull/1). A missing batch ID could match a real ID like `(line-1)`. Rows without IDs now keep their display labels but never join on those labels. [维护者确认合入主分支](https://github.com/snapkitlab/snapkitlab/pull/1#issuecomment-7879329783)
- [SKU Claim Review](https://github.com/sickn33/agentic-awesome-skills/blob/v22.8.0/skills/sku-claim-review/SKILL.md) — A straw appears in the photo. Does it ship with the cup? My listing review Skill is in [Agentic Awesome Skills v22.8.0](https://github.com/sickn33/agentic-awesome-skills/releases/tag/v22.8.0). [查看共同作者署名](https://github.com/sickn33/agentic-awesome-skills/commit/6a1a33247b4915ee3dee12beba648536c99e4ea4)

**Try in your browser**　[How did a refund become an invoice?](https://shizhen-yi.github.io/shizhen-yi/batch-proof/receipts.html?case=prepared) · [Who got assigned by mistake?](https://shizhen-yi.github.io/shizhen-yi/before-you-act/compare.html) · [退款怎么成了发票？](https://shizhen-yi.github.io/shizhen-yi/batch-proof/receipts.html?case=prepared&lang=zh) · [谁被误列为负责人？](https://shizhen-yi.github.io/shizhen-yi/before-you-act/compare.html?lang=zh)

## More decisions to try

- **[Creator](https://github.com/shizhen-yi/wechat-official-account-creator)** · “I wanted to wait for his stone to cross the river.” [Remove *his*, preview the fix and undo it](https://shizhen-yi.github.io/shizhen-yi/creator/en.html) · [Try on Hugging Face](https://huggingface.co/spaces/zackshizhenyi/quote-check) · [哪一个字改了？](https://shizhen-yi.github.io/shizhen-yi/creator/)
  - Several quotes to protect? See the [proposal for One-File-Tools](https://github.com/praveenscience/One-File-Tools/issues/917) and the [single-file implementation submitted for review](https://github.com/praveenscience/One-File-Tools/pull/918).
- **[Agent Handoff Check](https://github.com/shizhen-yi/agent-handoff-check)** · One filename, two 19-byte files. [Which copy belongs to this job?](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/copies.html) · [同名文件核对](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/copies.html?lang=zh) · [Trace the receipt](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/receipt.html) · [谁看过回执？](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/receipt.html?lang=zh) · [Review a dropped transfer](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/#T02)
- **[Manual Studio](https://github.com/shizhen-yi/manual-studio)** · The number is on the right page. Which part does it describe? [Whose 24 watts?](https://shizhen-yi.github.io/shizhen-yi/manual-studio/subjects.html) · [先审两句](https://shizhen-yi.github.io/shizhen-yi/manual-studio/subjects.html?lang=zh) · [Check the packing list](https://shizhen-yi.github.io/shizhen-yi/manual-studio/)
- **[Skillpack](https://github.com/shizhen-yi/skillpack)** · Two releases, 15 files each. [Which script changed?](https://github.com/shizhen-yi/skillpack/blob/main/docs/claim-match.md) [Preview an upgrade](https://shizhen-yi.github.io/shizhen-yi/skillpack/#upgrade) · [预演升级和回退](https://shizhen-yi.github.io/shizhen-yi/skillpack/?lang=zh#upgrade)
- **[Paper Receipts](https://github.com/shizhen-yi/paper-receipts)** · One delayed reply held up a second desk. [Replay the fix](https://shizhen-yi.github.io/shizhen-yi/receipts/race.html) · [双工位对照](https://shizhen-yi.github.io/shizhen-yi/receipts/race.html?lang=zh) · [Decide what prints next](https://shizhen-yi.github.io/shizhen-yi/receipts/en.html) · [还能发第二封吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/)

## Agent Skills

[Run one of 12 Skills in a fresh project](SKILLS.md) · [选一个 Skill，跑一份本地样例](SKILLS.zh-CN.md)

**[Agent Field Checks](https://github.com/shizhen-yi/agent-field-checks)** · [Try 15 cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/) · [中文使用说明](https://github.com/shizhen-yi/agent-field-checks/blob/main/README.zh-CN.md)

- [Restore Drill](https://shizhen-yi.github.io/shizhen-yi/field-checks/?case=restore-drill) · Both files match. Why does the export fail? [找回封面](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=restore-drill)
- [Claim Match](https://shizhen-yi.github.io/shizhen-yi/field-checks/litre.html) · Same two bottles. Who packed them? [核对组合装 CSV](https://shizhen-yi.github.io/shizhen-yi/field-checks/litre.html?lang=zh) · [Two cups, one lid](https://shizhen-yi.github.io/shizhen-yi/field-checks/?case=claim-match&lang=en) · [What should we ask the supplier?](https://shizhen-yi.github.io/shizhen-yi/field-checks/litre.html?case=hold) · [保存追问清单](https://shizhen-yi.github.io/shizhen-yi/field-checks/litre.html?case=hold&lang=zh)
  - [Where did 180 mL go?](https://shizhen-yi.github.io/shizhen-yi/field-checks/packing-test.html) · Inspect a model’s missing facts and score your own CSV. [用自己的模型复核](https://shizhen-yi.github.io/shizhen-yi/field-checks/packing-test.html?lang=zh)
- [Would you publish this rewrite?](https://shizhen-yi.github.io/shizhen-yi/field-checks/copy-review/) · Three product titles, two conflicting records and a checklist you can reuse. [试改三条商品标题](https://shizhen-yi.github.io/shizhen-yi/field-checks/copy-review/zh.html)
- [Cut Credits](https://shizhen-yi.github.io/shizhen-yi/field-checks/cues.html) · Cut the music. Cut the credit? Check three edits and save the draft. [剪掉配乐，署名也删吗？](https://shizhen-yi.github.io/shizhen-yi/field-checks/cues.html?lang=zh) · [Try another shot](https://shizhen-yi.github.io/shizhen-yi/field-checks/?case=cut-credits&lang=en)
- [Idea Gate](https://shizhen-yi.github.io/shizhen-yi/field-checks/reply.html) · Four people liked it. Two used it. What happens if the last person says no? [最后一条回复](https://shizhen-yi.github.io/shizhen-yi/field-checks/reply.html?lang=zh) · [Try the budget](https://shizhen-yi.github.io/shizhen-yi/field-checks/?case=idea-gate&lang=en)
- [Signal Panel](https://shizhen-yi.github.io/shizhen-yi/field-checks/?case=signal-panel) · Replay a lost press on a simulated six-slot display. [回放断线](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=signal-panel)

**[Scope Memory](https://github.com/shizhen-yi/scope-memory)** · [中文使用说明](https://github.com/shizhen-yi/scope-memory/blob/main/README.zh-CN.md)

- [Change one instruction](https://shizhen-yi.github.io/shizhen-yi/scope-memory/) · “English just this once.” What language should next week's report use? [只改这一次，会记多久？](https://shizhen-yi.github.io/shizhen-yi/scope-memory/?lang=zh)

**[Before You Act](https://github.com/shizhen-yi/before-you-act)** · [中文使用说明](https://github.com/shizhen-yi/before-you-act/blob/main/README.zh-CN.md)

- [Scope before search](https://shizhen-yi.github.io/shizhen-yi/before-you-act/#scope) · Switch a support reply to public. Which source can you still cite? [切换读者](https://shizhen-yi.github.io/shizhen-yi/before-you-act/?lang=zh#scope)
- [Meeting ownership](https://shizhen-yi.github.io/shizhen-yi/before-you-act/#meeting) · Jo backs out and Mina changes the deadline. Which two lines matter? [回放五句发言](https://shizhen-yi.github.io/shizhen-yi/before-you-act/?lang=zh#meeting)
- Jordan speaks last in both meetings. [Who posts the report?](https://shizhen-yi.github.io/shizhen-yi/before-you-act/pairs.html) · [谁来校对退款说明？](https://shizhen-yi.github.io/shizhen-yi/before-you-act/pairs.html?lang=zh) · [16 fictional transcripts and scorer](https://huggingface.co/datasets/zackshizhenyi/meeting-owner-pairs)
- [Test a meeting extractor on six pairs](https://gist.github.com/shizhen-yi/56221611bfd6f88f6d2a22fc09f97fa3) · Two runs can score 11/12 for different reasons. [谁答应周五发纪要？](https://shizhen-yi.github.io/shizhen-yi/before-you-act/?lang=zh#caution)

**[Evidence Skills](https://github.com/shizhen-yi/evidence-skills)** · [中文使用说明](https://github.com/shizhen-yi/evidence-skills/blob/main/README.zh-CN.md)

- [Trace a weekly report](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/trace-weekly-report) · Recalculate net sales and growth from the underlying rows.
- [Review an interview](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/interview-evidence) · [“I did ship in May” or “I may ship in May”?](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#may) · [哪句能算成果？](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#may)
- [Edit with voice](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/edit-with-voice) · [Did the edit cut the fee by 90%?](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#decimal) · [多一个点，少收多少钱？](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#decimal) · [Eight pairs to test a proofreader](https://gist.github.com/shizhen-yi/974e8af6a3b05ae844ce1c1f8b63de6f)

<details>
<summary>Seven more skills and four demos · 更多技能与演示</summary>

[AI PM](https://github.com/shizhen-yi/ai-pm-skill/blob/main/SKILL.md) · [Manual Studio](https://github.com/shizhen-yi/manual-studio/tree/main/skills/manual-draft) · [Creator (MIT)](https://github.com/shizhen-yi/wechat-official-account-creator/tree/main/skills/wechat-official-account-creator) · [Zhiji (MIT)](https://github.com/shizhen-yi/zhiji-public/tree/main/skills/zhiji-chinese-planner)

[Handoff review](https://github.com/shizhen-yi/agent-handoff-check/tree/main/skills/my-team) · [Prepare a Skill](https://github.com/shizhen-yi/skillpack/tree/main/skills/skillpack-prepare) · [Release and roll back](https://github.com/shizhen-yi/skillpack/tree/main/skills/skillpack-release)

- [Zhiji](https://github.com/shizhen-yi/zhiji-public) · [Can a task move to Wednesday and keep its attachment?](https://shizhen-yi.github.io/shizhen-yi/zhiji/en.html) · [改期后附件还在吗？](https://shizhen-yi.github.io/shizhen-yi/zhiji/)
- [FrameLog](https://github.com/shizhen-yi/framelog) · [Can you drop the old bridge credit?](https://shizhen-yi.github.io/shizhen-yi/framelog/credits.html) · [换镜后谁还要署名？](https://shizhen-yi.github.io/shizhen-yi/framelog/credits.html?lang=zh) · [Edit the film](https://shizhen-yi.github.io/shizhen-yi/framelog/studio.html?lang=en)
- [Signal Cube](https://github.com/shizhen-yi/signal-cube) · [Save a simulated frame comparison as a PNG](https://shizhen-yi.github.io/shizhen-yi/signal-cube/en.html) · [保存双帧对比图](https://shizhen-yi.github.io/shizhen-yi/signal-cube/)

</details>

<details>
<summary>Field notes, videos and evaluation data · 复盘、视频与评测</summary>

## A test that passes for the wrong reason

A clock is from **1884**. A lamp is from **1886**. A checker accepts 1886 for both because the year exists in the catalogue. [Fix the clock in Batch Proof](https://shizhen-yi.github.io/shizhen-yi/batch-proof/), then [compare the checks](workshop/README.md).

[32 synthetic regression cases](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases) · [Run the Python verifier offline](workshop/decision-review-cases/README.md)

[Write a decision memo](https://shizhen-yi.github.io/shizhen-yi/ai-pm/en.html#own-title) · [FrameLog · 22 秒双语演示](https://shizhen-yi.github.io/shizhen-yi/framelog/watch.html) · [Four tools you can save and run offline](docs/offline/README.md)

- [Decision Lab](https://shizhen-yi.github.io/shizhen-yi/lab/) · Eight short review exercises. [Try them on Hugging Face](https://huggingface.co/spaces/zackshizhenyi/decision-lab)
- [I cleared the last warning by copying the mistake](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro-en.html) · [我把标准表也改错了，最后一条告警消失了](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro.html)
- [If a receipt times out, should you print again?](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/en.html) · [回执重试了，纸会再打一张吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/)
- [Would you fill in the blank warranty line?](https://gist.github.com/shizhen-yi/33487f61f7b936c7c372f45a0f00290b) · Compare two JSON files.
- [Two notes, zero tasks](https://github.com/anthropics/skills/discussions/2401) · 同样显示零项，哪条还需要追问？

</details>

[What would you change?](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en) · [中文反馈](https://shizhen-yi.github.io/shizhen-yi/feedback/)　Please use fictional examples.
