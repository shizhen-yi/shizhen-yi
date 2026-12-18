# 演示来源

这里保存公开版本的静态副本。演示与原仓库分别更新。各项目沿用原仓库的许可条件。

- [公众号 Creator · 606b1c13](https://github.com/shizhen-yi/wechat-official-account-creator/tree/606b1c13e9ddae3fe26d26ecf077dd7f7ddfe766)。[MIT](docs/creator/LICENSE.txt) · [样例与素材说明](docs/creator/ASSETS.md)。
- [帧笺 FrameLog · 63fdfdce](https://github.com/shizhen-yi/framelog/tree/63fdfdcea11694218bb08a030d6a5a4655c5c91c)。仅作作品展示。
- [AI PM 产品总监 · f668468d](https://github.com/shizhen-yi/ai-pm-skill/tree/f668468db9458cfc3f675e48630fcca7eb826fe9)。仅作作品展示。
- [智记 Zhiji · e97e50f0](https://github.com/shizhen-yi/zhiji-public/tree/e97e50f08002d69dc3bf5a394a04c06a364b71b5)。[MIT](docs/zhiji/LICENSE.txt)。此副本固定为演示模式，关闭外部连接，隐藏模型配置。
- [纸上见 Paper Receipts · 240b743a](https://github.com/shizhen-yi/paper-receipts/tree/240b743a7bbb410f3d5837a260375700e5731702)。仅作作品展示。

[English gallery](docs/en/index.html) · The two captioned walkthroughs use synthetic examples from Creator and FrameLog. The English handoff and receipt simulator are translations of the examples listed above. The underlying editor and command-line interfaces retain their original languages.


[FrameLog S02](docs/framelog/watch.html) uses synthetic scenes, fictional credits, an original soundtrack and bilingual captions. The handoff example contains no private footage.

- [Manual Studio · eea63a9c](https://github.com/shizhen-yi/manual-studio/tree/eea63a9c7ed60a600f7719598b612dcf702575e5) 公开演示仅用虚构音箱资料。用仓库里的 `python3 tools/site.py ../public` 生成静态页面。英文和中文回放各使用一次保存的起草结果，网页不调用模型。

## Presentation updates

The catalogue uses captures of the interactive demos. The hosted editions have their own typography, navigation and presentation layers. Historical walkthrough videos can show earlier layouts. Feedback goes to the selected project's GitHub issue composer after an explicit click. The gallery has no analytics scripts.

- [batch-proof · e146b5bc](https://github.com/shizhen-yi/batch-proof/tree/e146b5bc41133717247745e6e6ce14452a3cf836) A fictional exhibition and synthetic packets.

- [signal-cube · 417ff605](https://github.com/shizhen-yi/signal-cube/tree/417ff6059c4a94d7016fd65e2634541b58ed1d89) Host-rendered frames and simulated readings. No live Wi-Fi data.

## English trials

[Decision Lab](docs/lab/index.html) contains eight short fictional decisions. Answers are checked against the stated scenario and the prototype’s rules. It does not run a model, assess a real system or record visitors’ choices.

The hosted [Creator](docs/creator/en.html), [AI PM Skill](docs/ai-pm/en.html) and [Zhiji](docs/zhiji/en.html) trials are focused English exercises with local controls. The original interfaces remain available in Chinese. After confirmation, the browser sends the draft to the GitHub issue composer. Posting it publicly is a separate action.

## Local tools

[Three single-file editions](docs/offline/README.md) are built from this repository’s hosted examples. The hosted Creator comparison and AI PM memo accept user-supplied text. Their inputs are used locally, never passed to the feedback form. The comparison checks code points after browser newline normalization. Its optional whitespace rule collapses each run to one space. Neither tool validates the truth of a statement or calls a model.

The English Manual Studio exercise records a fictional choice. Its review notes and updated layout belong to the hosted edition. The full editor and historical releases remain separate.

## Review exercises

The hosted Zhiji, FrameLog and Paper Receipts walkthroughs use fixed examples. The Chinese apps remain available from those pages. Batch Proof works on a fictional catalogue. Signal Cube replays simulated input captured on the host. It makes no live radio measurements.

The [regression set](workshop/decision-review-cases/README.md) contains synthetic examples of the eight review tasks. Codex assisted with implementation and example preparation. Neon reviewed layouts and copy. The reference checks test the stated rules for these cases. They do not measure model accuracy or external usage.

- [Evidence Skills](https://github.com/shizhen-yi/evidence-skills) · [MIT](https://github.com/shizhen-yi/evidence-skills/blob/main/LICENSE). The interactive proof uses fictional examples and precomputed checks. No user files are processed in the browser.

- [Before You Act](https://github.com/shizhen-yi/before-you-act) · [MIT](https://github.com/shizhen-yi/before-you-act/blob/main/LICENSE). The lookup replays a local filter over fictional records. Meeting readings were annotated step by step and checked for citation structure. Neon advised on the bilingual layout and opening copy.
