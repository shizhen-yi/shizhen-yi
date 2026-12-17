# Would you ship it?

The AI draft and the spec sheet both say a power adapter is included. Page 2 of the packing list says it’s sold separately. What happens when two checks pass for the same wrong reason?

**[Review the claim and export the record →](https://shizhen-yi.github.io/shizhen-yi/manual-studio/)**

Working on your own project? [Compare a draft with the original](https://shizhen-yi.github.io/shizhen-yi/creator/en.html) or [turn an automation idea into a review memo](https://shizhen-yi.github.io/shizhen-yi/ai-pm/en.html#own-title). Both run in your browser. [Save the tools for offline use](docs/offline/README.md).

[**Make the call in Decision Lab →**](https://shizhen-yi.github.io/shizhen-yi/lab/) · [Try it on Hugging Face](https://huggingface.co/spaces/zackshizhenyi/decision-lab) · [Explore all eight in English](https://shizhen-yi.github.io/shizhen-yi/en/) · [中文版](https://shizhen-yi.github.io/shizhen-yi/)

A museum clock is dated **1884**. The model copies **1886** from the lamp. Both years are in the catalogue, so a test passes. [Try the broken check](workshop/README.md) or run `python3 workshop/decision-review-cases/verify.py` after cloning this repo. [32 synthetic cases on Hugging Face](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases) · [Offline files](workshop/decision-review-cases/README.md)

I’m Zack Shi. I build tools for reviewing AI output, correcting it and recovering when a handoff goes wrong. The eight browser examples use fictional records or simulated readings. No login or model key needed.

## Four agent skills · 四个 Skill

| Read the instructions | A question to try | License in repo |
| --- | --- | --- |
| [Zhiji · 智记](https://github.com/shizhen-yi/zhiji-public/tree/main/skills/zhiji-chinese-planner) | “改到周三，附件还是 v3。” Can you move one reminder and keep its attachment? | MIT |
| [Creator · 公众号排版](https://github.com/shizhen-yi/wechat-official-account-creator/tree/main/skills/wechat-official-account-creator) | Can you format an article without changing a quote? | MIT |
| [AI PM · 产品评审](https://github.com/shizhen-yi/ai-pm-skill/blob/main/SKILL.md) | What would you ask before letting an agent assign tickets? | Unspecified |
| [Manual Studio · 手册草稿](https://github.com/shizhen-yi/manual-studio/tree/main/skills/manual-draft) | Which claims need evidence before they go to print? | Unspecified |

[Discuss a Chinese note](https://github.com/anthropics/skills/discussions/2401) · 同样是零条待办，怎样区分“时间有冲突”和“安排已取消”？

## Eight cases to try

| Try a prototype | What would you check? |
| --- | --- |
| [Manual Studio](https://shizhen-yi.github.io/shizhen-yi/manual-studio/) | Does the packing list support the claim? |
| [Batch Proof](https://shizhen-yi.github.io/shizhen-yi/batch-proof/) | Did the clock borrow the lamp’s date? |
| [Signal Cube](https://shizhen-yi.github.io/shizhen-yi/signal-cube/?lang=en) | Can two identical arc counts hide a 22-point drop? |
| [FrameLog](https://shizhen-yi.github.io/shizhen-yi/framelog/en.html) | Which credit should disappear when a shot changes? |
| [Creator](https://shizhen-yi.github.io/shizhen-yi/creator/en.html) | Where did the wording first change? |
| [AI PM Skill](https://shizhen-yi.github.io/shizhen-yi/ai-pm/en.html) | Who owns a wrong assignment, and how could you undo it? |
| [Zhiji](https://shizhen-yi.github.io/shizhen-yi/zhiji/en.html) | Did rescheduling a task lose the attachment? |
| [Paper Receipts](https://shizhen-yi.github.io/shizhen-yi/receipts/en.html) | Can you resume a print queue without duplicating a letter? |

[Where did you hesitate?](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en) A case number and one sentence about what you expected would help. You can also [challenge a decision on Hugging Face](https://huggingface.co/spaces/zackshizhenyi/decision-lab/discussions/1). Please leave out private data.

## 八个产品实验

模型把台灯的年份抄到了座钟上，两个年份都能在目录里找到。怎样写测试才能抓到这个错？[下载 32 条合成样例和离线验证脚本](workshop/decision-review-cases/README.md)。

[**在浏览器里试用全部作品 →**](https://shizhen-yi.github.io/shizhen-yi/)　无需注册。所有例子都用虚构或合成数据。

### [Manual Studio](https://github.com/shizhen-yi/manual-studio) · Would you print “adapter included”?

草稿与配置表逐字一致。翻到第 2 页，你还愿意签字吗？

[English case study](https://shizhen-yi.github.io/shizhen-yi/manual-studio/) · [中文体验](https://shizhen-yi.github.io/shizhen-yi/manual-studio/zh.html) · [Replay an AI draft](https://shizhen-yi.github.io/shizhen-yi/manual-studio/studio.html#en-trial) · [双语离线版](https://github.com/shizhen-yi/manual-studio/releases/latest)

[![A reviewer checks the speaker packing list](docs/specimens/manual-alt.png)](https://shizhen-yi.github.io/shizhen-yi/manual-studio/)

### 改完稿，还能找到原来的那句话吗？

[公众号 Creator](https://github.com/shizhen-yi/wechat-official-account-creator) 支持逐字核对原话、检查配图、预览手机稿。试着删掉故事里的“他的”，看看审稿栏会怎么提示。

[![公众号 Creator 的本地审稿与手机预览](docs/specimens/creator.png)](https://shizhen-yi.github.io/shizhen-yi/creator/)

[试改一篇样稿](https://shizhen-yi.github.io/shizhen-yi/creator/) · [下载离线版](https://github.com/shizhen-yi/wechat-official-account-creator/archive/refs/heads/main.zip)

### 接下来，选一个问题

| 项目 | 可以试什么 |
| --- | --- |
| [Batch Proof · 展签校对](https://github.com/shizhen-yi/batch-proof) | [四件展品，哪一年抄错了？](https://shizhen-yi.github.io/shizhen-yi/batch-proof/?lang=zh) · [Trace the copied year](https://shizhen-yi.github.io/shizhen-yi/batch-proof/) |
| [Signal Cube · 信号小方](https://github.com/shizhen-yi/signal-cube) | [固定两帧，对照模拟信号](https://shizhen-yi.github.io/shizhen-yi/signal-cube/) · [Compare pixel captures](https://shizhen-yi.github.io/shizhen-yi/signal-cube/?lang=en) |
| [帧笺 FrameLog](https://github.com/shizhen-yi/framelog) | [Watch the 22s demo · 双语短片](https://shizhen-yi.github.io/shizhen-yi/framelog/watch.html) · [第二镜换了，片尾该删掉谁？](https://shizhen-yi.github.io/shizhen-yi/framelog/) |
| [AI PM 产品总监](https://github.com/shizhen-yi/ai-pm-skill) | [散会了，AI 能直接在 Jira 建单吗？](https://shizhen-yi.github.io/shizhen-yi/ai-pm/) |
| [智记 Zhiji](https://github.com/shizhen-yi/zhiji-public) | [“明早发，改周三下午。”留哪条？](https://shizhen-yi.github.io/shizhen-yi/zhiji/) |
| [纸上见 Paper Receipts](https://github.com/shizhen-yi/paper-receipts) | [第一张纸只打了一半，第二封还发吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/) |

[哪一步卡住了？](https://shizhen-yi.github.io/shizhen-yi/feedback/) · [Share a real trial](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en)　请使用虚构例子，避免贴出个人信息或工作材料。

### 实验笔记 · Field notes

[我把标准表也改错了，手册的最后一条告警消失了](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro.html) · [I cleared the last warning by copying the mistake](https://shizhen-yi.github.io/shizhen-yi/manual-studio/retro-en.html)

[回执重试了，纸会再打一张吗？](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/) · [If a receipt times out, should you print again?](https://shizhen-yi.github.io/shizhen-yi/receipts/retry/en.html)

[Would you fill in the blank warranty line?](https://gist.github.com/shizhen-yi/33487f61f7b936c7c372f45a0f00290b) · Run the Manual Studio M2 comparison with two JSON files.
