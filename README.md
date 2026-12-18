# Zack Shi · AI Product Manager

*A fictional print job.* The draft says the adapter is included. So does the spec. **Would you print it?** [Check page 2 of the packing list first.](https://shizhen-yi.github.io/shizhen-yi/manual-studio/)

I build tools for checking AI work before it goes to a customer. The demos use fictional records and simulated readings.

[Explore eight browser cases](https://shizhen-yi.github.io/shizhen-yi/en/) · [中文作品集](https://shizhen-yi.github.io/shizhen-yi/) · [Two local Python tools](#local-tools)

## What would you check?

| Project | Try a decision · 中文体验 |
| --- | --- |
| [AI PM Skill](https://github.com/shizhen-yi/ai-pm-skill/blob/main/README.en.md) | [Would you fund an AI search pilot?](https://shizhen-yi.github.io/shizhen-yi/ai-pm/field-test.html#03)<br>[散会就能建单吗？](https://shizhen-yi.github.io/shizhen-yi/ai-pm/) |
| [Manual Studio](https://github.com/shizhen-yi/manual-studio) | [Which source settles a disputed claim?](https://shizhen-yi.github.io/shizhen-yi/manual-studio/)<br>[装箱单怎么写？](https://shizhen-yi.github.io/shizhen-yi/manual-studio/zh.html) |
| [Creator](https://github.com/shizhen-yi/wechat-official-account-creator) | [Did a rewrite change a protected quote?](https://shizhen-yi.github.io/shizhen-yi/creator/en.html)<br>[哪一个字改了？](https://shizhen-yi.github.io/shizhen-yi/creator/) |
| [Zhiji](https://github.com/shizhen-yi/zhiji-public) | [Can a task move to Wednesday and keep its attachment?](https://shizhen-yi.github.io/shizhen-yi/zhiji/en.html)<br>[改期后附件还在吗？](https://shizhen-yi.github.io/shizhen-yi/zhiji/) |
| [Batch Proof](https://github.com/shizhen-yi/batch-proof) | [Did the clock inherit the lamp’s date?](https://shizhen-yi.github.io/shizhen-yi/batch-proof/)<br>[年份串到哪张展签了？](https://shizhen-yi.github.io/shizhen-yi/batch-proof/?lang=zh) |
| [FrameLog](https://github.com/shizhen-yi/framelog) | [Who leaves the credits when shot 2 changes?](https://shizhen-yi.github.io/shizhen-yi/framelog/en.html)<br>[换个镜头，谁还署名？](https://shizhen-yi.github.io/shizhen-yi/framelog/) |
| [Paper Receipts](https://github.com/shizhen-yi/paper-receipts) | [The printer stopped halfway. Send the next letter?](https://shizhen-yi.github.io/shizhen-yi/receipts/en.html)<br>[只印出一半，还发第二封吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/) |
| [Signal Cube](https://github.com/shizhen-yi/signal-cube) | [Same signal bars, different scores?](https://shizhen-yi.github.io/shizhen-yi/signal-cube/?lang=en)<br>[格数相同，分数呢？](https://shizhen-yi.github.io/shizhen-yi/signal-cube/) |

## Local tools

**[Agent Handoff Check](https://github.com/shizhen-yi/agent-handoff-check)** · The connection dropped after the last byte. The local copy still opens. [Would you send it again?](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/#T02) · [换你会重发吗？](https://shizhen-yi.github.io/shizhen-yi/agent-handoff-check/?lang=zh#T02)

**[Skillpack](https://github.com/shizhen-yi/skillpack)** · A Skill upgrade replaced the reference document. [Watch the old file and output come back.](https://shizhen-yi.github.io/shizhen-yi/skillpack/#upgrade) · [旧文件回来了吗？](https://shizhen-yi.github.io/shizhen-yi/skillpack/?lang=zh#upgrade)

Both tools run locally with Python 3.9+ and the standard library. The demos use fictional records.

## Agent skills · 可直接阅读的指令

[AI PM](https://github.com/shizhen-yi/ai-pm-skill/blob/main/SKILL.md) · [Manual Studio](https://github.com/shizhen-yi/manual-studio/tree/main/skills/manual-draft) · [Creator (MIT)](https://github.com/shizhen-yi/wechat-official-account-creator/tree/main/skills/wechat-official-account-creator) · [Zhiji (MIT)](https://github.com/shizhen-yi/zhiji-public/tree/main/skills/zhiji-chinese-planner)

[Handoff review](https://github.com/shizhen-yi/agent-handoff-check/tree/main/skills/my-team) · [Prepare a Skill](https://github.com/shizhen-yi/skillpack/tree/main/skills/skillpack-prepare) · [Release and roll back](https://github.com/shizhen-yi/skillpack/tree/main/skills/skillpack-release)

<details>
<summary>Field notes, videos and evaluation data · 复盘、视频与评测</summary>

## A test that passes for the wrong reason

A clock is from **1884**. A lamp is from **1886**. A checker accepts 1886 for both because the year exists in the catalogue. [Fix the clock in Batch Proof](https://shizhen-yi.github.io/shizhen-yi/batch-proof/), then [compare the checks](workshop/README.md).

[32 synthetic regression cases](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases) · [Run the Python verifier offline](workshop/decision-review-cases/README.md)

[Write a decision memo](https://shizhen-yi.github.io/shizhen-yi/ai-pm/en.html#own-title) · [FrameLog · 22 秒双语演示](https://shizhen-yi.github.io/shizhen-yi/framelog/watch.html) · [Save three tools for offline use](docs/offline/README.md)

- [Decision Lab](https://shizhen-yi.github.io/shizhen-yi/lab/) · Eight short review exercises. [Try them on Hugging Face](https://huggingface.co/spaces/zackshizhenyi/decision-lab)
- [I cleared the last warning by copying the mistake](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro-en.html) · [我把标准表也改错了，最后一条告警消失了](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro.html)
- [If a receipt times out, should you print again?](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/en.html) · [回执重试了，纸会再打一张吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/)
- [Would you fill in the blank warranty line?](https://gist.github.com/shizhen-yi/33487f61f7b936c7c372f45a0f00290b) · Compare two JSON files.
- [Two notes, zero tasks](https://github.com/anthropics/skills/discussions/2401) · 同样显示零项，哪条还需要追问？

</details>

[What would you change?](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en) · [中文反馈](https://shizhen-yi.github.io/shizhen-yi/feedback/)　Please use fictional examples.
