# 演示来源

这里保存公开版本的静态副本。演示与原仓库分别更新。各项目沿用原仓库的许可条件。

- [公众号 Creator · 06c6ef11](https://github.com/shizhen-yi/wechat-official-account-creator/tree/06c6ef11f90451fef1861a1f7cd27f50f3c65535)。[MIT](docs/creator/LICENSE.txt) · [样例与素材说明](docs/creator/ASSETS.md)。完整编辑器复用该版本的脚本，保留本站样式。英文练习与离线版复用该编辑器的原话定位与上下文检查代码，由 `tools/offline.py` 同步生成。
- [帧笺 FrameLog · 63fdfdce](https://github.com/shizhen-yi/framelog/tree/63fdfdcea11694218bb08a030d6a5a4655c5c91c)。仅作作品展示。
- [AI PM 产品总监 · f668468d](https://github.com/shizhen-yi/ai-pm-skill/tree/f668468db9458cfc3f675e48630fcca7eb826fe9)。仅作作品展示。
- [智记 Zhiji · e97e50f0](https://github.com/shizhen-yi/zhiji-public/tree/e97e50f08002d69dc3bf5a394a04c06a364b71b5)。[MIT](docs/zhiji/LICENSE.txt)。此副本固定为演示模式，关闭外部连接，隐藏模型配置。
- [纸上见 Paper Receipts · 240b743a](https://github.com/shizhen-yi/paper-receipts/tree/240b743a7bbb410f3d5837a260375700e5731702)。仅作作品展示。 [回执重试复盘](docs/receipts/retry/index.html)使用 [Python 对照实验 0d3234d9](https://github.com/shizhen-yi/paper-receipts/tree/0d3234d9fda59082f9e8c98698b0d388f957039b)。 [双工位对照](docs/receipts/race.html)使用 [Python 实验 06bca26c](https://github.com/shizhen-yi/paper-receipts/blob/06bca26c3f2670eaea50eba0c31a7e5872b2ad35/checks/receipt_race.py) 生成的四组记录。

[English gallery](docs/en/index.html) · The two captioned walkthroughs use synthetic examples from Creator and FrameLog. The English handoff and receipt simulator are translations of the examples listed above. The underlying editor and command-line interfaces retain their original languages.


[FrameLog S02](docs/framelog/watch.html) uses synthetic scenes, fictional credits, an original soundtrack and bilingual captions. The handoff example contains no private footage.

- [Manual Studio · d5562420](https://github.com/shizhen-yi/manual-studio/tree/d5562420643b24c982c03b66f9fc2480ea428c58) 公开演示仅用虚构音箱资料。用仓库里的 `python3 tools/site.py ../public` 生成中英文工作台和 `choice.js`。作品页另外保留专用的导航、封面和复盘入口。英文和中文回放各使用一次保存的起草结果，网页不调用模型。 同一构建输出 subjects.html，作品页另加分享元数据和本地界面截图。

## Presentation updates

The catalogue uses captures of the interactive demos. The hosted editions have their own typography, navigation and presentation layers. Historical walkthrough videos can show earlier layouts. Feedback goes to the selected project's GitHub issue composer after an explicit click. The gallery has no analytics scripts.

- [batch-proof · 72e88f1a](https://github.com/shizhen-yi/batch-proof/tree/72e88f1a7e825e900d4f4c3a807847b7339a2207) A fictional exhibition and synthetic packets. The gallery also keeps the current language in its URL.

- [signal-cube · 417ff605](https://github.com/shizhen-yi/signal-cube/tree/417ff6059c4a94d7016fd65e2634541b58ed1d89) Host-rendered frames and simulated readings. No live Wi-Fi data.

The [English Signal Cube entry](docs/signal-cube/en.html) shares the player, frames and controls with the [Chinese page](docs/signal-cube/index.html). Run `python3 tools/signal_english.py` after changing that markup. Run `python3 tools/check_previews.py` to verify both share cards and catch a stale entry.

For a local copy of the [Signal Cube gallery](docs/signal-cube/index.html), keep `captures.js` beside the page. It supplies the local frame data when the browser cannot fetch individual files via `file:`. The hosted player loads individual segments only as needed. Run `python3 tools/check_signal_frames.py` to compare both versions offline and verify both full RGB565 recordings.

本地打开作品页时请保留同目录的 `captures.js`。本地版从该文件读取画面，网页版按需读取片段。两种方式使用相同的模拟数据。

## English trials

[Decision Lab](docs/lab/index.html) contains eight short fictional decisions. Answers are checked against the stated scenario and the prototype’s rules. It does not run a model, assess a real system or record visitors’ choices.

After a decision, **Inspect 4 JSON checks** opens four synthetic structured outputs for that project. They use narrower rules than the interactive decisions. The page includes an exact copy of [Decision Review Cases at 7e71a02e](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases/tree/7e71a02e0ed6cce00ff14ca4604b9751ca3d0b46) inside `script#regression`. Run `python3 tools/check_lab.py` to check the embedded rows offline. For an independent check, put [data.jsonl](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases/resolve/7e71a02e0ed6cce00ff14ca4604b9751ca3d0b46/data.jsonl) and [verify.py](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases/resolve/7e71a02e0ed6cce00ff14ca4604b9751ca3d0b46/verify.py) together and run `python3 verify.py`. [Try one synthetic input](workshop/decision-review-cases/README.md#try-your-own-counterexample) or compare the 24 [Node.js teaching examples](workshop/README.md). [Try case 02](https://shizhen-yi.github.io/shizhen-yi/lab/#case-02) or [open the Space](https://huggingface.co/spaces/zackshizhenyi/decision-lab).

The hosted [Creator](docs/creator/en.html), [AI PM Skill](docs/ai-pm/en.html) and [Zhiji](docs/zhiji/en.html) trials are focused English exercises with local controls. The original interfaces remain available in Chinese. After confirmation, the browser sends the draft to the GitHub issue composer. Posting it publicly is a separate action.

## Local tools

[Four single-file editions](docs/offline/README.md) are built from this repository’s hosted examples. The hosted Creator comparison and AI PM memo accept user-supplied text. Their inputs are used locally, never passed to the feedback form. The comparison checks code points after browser newline normalization. Its optional whitespace rule collapses each run to one space and disables insertions. In exact mode, the original must contain the supplied quote. A unique gap can be filled after confirmation, with an immediate undo option. Neither tool validates the truth of a statement or calls a model.

The English Manual Studio exercise records a fictional choice. Its review notes and updated layout belong to the hosted edition. The full editor and historical releases remain separate.

## Review exercises

The Zhiji and Paper Receipts walkthroughs use fixed examples. The Chinese apps remain available from those pages.

The [three-cut exercise](docs/framelog/credits.html) is a [standalone example from FrameLog 0.3.0](https://github.com/shizhen-yi/framelog/blob/ae31ba0aa6a46bcae4c2ac1a2c10978e0f01aa74/examples/credits.html). It embeds the same core and illustrated storyboard as the studio. Saving a JSON file uses the [Cut Credits interchange format](https://github.com/shizhen-yi/agent-field-checks/blob/v1.5.0/skills/cut-credits/format.md) with aliases for shots, assets and filenames. The preview is a screenshot. Neon advised on the three-step filmstrip and bilingual copy.

The editable [FrameLog studio](docs/framelog/studio.html) uses the [bilingual source](https://github.com/shizhen-yi/framelog/tree/ae31ba0aa6a46bcae4c2ac1a2c10978e0f01aa74). The earlier FrameLog reference above documents the original exhibit. The single-file build inlines the editor assets and starts in English. Directly opened copies group saves by folder path. Review earlier local saves only on your own device and keep exported JSON private. The UI language and the HTML handoff language are independent. Changes stay in the viewer's browser. All media and credits in the sample are fictional. Batch Proof works on a fictional catalogue. Signal Cube replays simulated input captured on the host. It makes no live radio measurements.

The [regression set](workshop/decision-review-cases/README.md) contains synthetic examples of the eight review tasks. Codex assisted with implementation and example preparation. Neon reviewed layouts and copy. The reference checks test the stated rules for these cases. They do not measure model accuracy or external usage.

- [Evidence Skills](https://github.com/shizhen-yi/evidence-skills) · [MIT](https://github.com/shizhen-yi/evidence-skills/blob/main/LICENSE). The second report uses the [trace-weekly-report v1.1.0 sample](https://github.com/shizhen-yi/evidence-skills/blob/8c1451dcefb7b0e73a0de9924b15371cd187fead/skills/trace-weekly-report/examples/mixed-currency.json). The [damaged amount exercise](https://github.com/shizhen-yi/evidence-skills/blob/dcddcbacea95aac4da3ce592df83a5f7e364a9f9/skills/trace-weekly-report/examples/damaged-amount.json) replays the field error from Trace Weekly Report 1.2.0. The [one-dot exercise](https://github.com/shizhen-yi/evidence-skills/blob/20f979e5c35bb8bfbfdec3318a035d1389ffc23e/skills/edit-with-voice/examples/one-dot.json) replays the preview from Edit with Voice 1.2.0 on a fictional invoice. The [currency swap exercise](https://github.com/shizhen-yi/evidence-skills/blob/ff6b0798639cbc9548acc050cb2382705305ff0a/skills/edit-with-voice/examples/currency-swap.json) replays the preview from Edit with Voice 1.3.0 on fictional payment terms. The edit example uses [Edit with Voice v1.1.0](https://github.com/shizhen-yi/evidence-skills/blob/bba024fdeeab90b865eaeddb2c9a9e4d167d07b0/skills/edit-with-voice/examples/proposed.json). The quote exercise uses [Interview Evidence v1.1.0](https://github.com/shizhen-yi/evidence-skills/blob/656f4c33f9f944d92ff36f79c2f9d1e2ca54614d/skills/interview-evidence/examples/quotes.json). The [May question](https://github.com/shizhen-yi/evidence-skills/blob/2efd8a3d4520f4256818afa5ea1974b6e3ed222b/skills/interview-evidence/examples/may.json) pairs identical excerpts in two different sentences for each language. The interactive proof uses fictional examples and precomputed checks. No user files are processed in the browser.

- [Before You Act](https://github.com/shizhen-yi/before-you-act) · [MIT](https://github.com/shizhen-yi/before-you-act/blob/main/LICENSE). The six lookup scenarios and saved reply checks replay [Scope Before Search 1.1.0](https://github.com/shizhen-yi/before-you-act/blob/34bd7b5b8ab1c1ed7937c584d9329f882331fb8a/tools/examples.py) on fictional records. Meeting readings were annotated step by step and checked for citation structure. The three deadline drafts, both versions of the last turn and the second meeting example replay [the v1.2.1 wording checks](https://github.com/shizhen-yi/before-you-act/blob/097202bbd4a6cbb4a9adde5ad4ff41e76eac1d39/tools/examples.py) alongside an editorial recommendation to ask Jo. Neon advised on the bilingual layout and opening copy.

[Meeting Owner Pairs](docs/before-you-act/pairs.html) replays eight fictional pairs from the [public test split and separate answer key](https://huggingface.co/datasets/zackshizhenyi/meeting-owner-pairs/tree/329432fed3d21db214ec3506729543c8241ab105). English and Chinese each have four pairs. Neon advised on typography and the two-column comparison. To reproduce, get [the source tree with the MIT notice](https://github.com/shizhen-yi/before-you-act/tree/3cad52a3b0e716223bb5a0fe680f75335cdbfb14), then run `python3 tools/build_pairs.py INPUT_DIR docs/before-you-act/pairs-data.js --check` with INPUT_DIR pointing at `eval/owner-pairs`. See the [license](docs/before-you-act/PAIRS-LICENSE.txt).

- [Scope Memory](https://github.com/shizhen-yi/scope-memory) · [MIT](https://github.com/shizhen-yi/scope-memory/blob/main/LICENSE). The download packages [Scope Memory v1.2.0](https://github.com/shizhen-yi/scope-memory/tree/aae7e8443c85690ac88c783eff3229438b5ce7d3/skills/scope-memory) with its license and sample. A separate exercise replays the English and Chinese README examples with saved clock and read results. The preview compares three proposed events at each step and exposes no preference values in its reports. Neon suggested the walkthrough. The two fictional timelines replay results generated by [the local CLI](https://github.com/shizhen-yi/scope-memory/blob/main/tools/walkthrough.py). The browser uses no personal memory store. Neon advised on the visual direction and bilingual copy.

- [Agent Field Checks](https://github.com/shizhen-yi/agent-field-checks) · [MIT](https://github.com/shizhen-yi/agent-field-checks/blob/main/LICENSE). The [dated offer exercise](docs/field-checks/offer/index.html) presents eight saved runs of [Claim Match 1.2.0](https://github.com/shizhen-yi/agent-field-checks/tree/v1.3.0/skills/claim-match) on fictional packing records. Reproduce the data with `python3 tools/build_offers.py --check`. Neon advised on the packing slip layout. The proof slip compares [six draft titles from claim-match v1.1.0](https://github.com/shizhen-yi/agent-field-checks/blob/daa7c7c4df8b78caaa37e0dbfbed718fa4657a53/skills/claim-match/examples/capacity.json) with saved wording checks. Neon suggested the layout. The five independent examples use fictional inputs and saved results from [the Python checks](https://github.com/shizhen-yi/agent-field-checks/blob/main/docs/results.json). The budget slider illustrates a counterfactual. Signal Panel replays synthetic events without device interaction. No private workspaces, media, firmware or hardware validation are included. Neon advised on the visual direction and bilingual opening.

The [one-reply exercise](docs/field-checks/reply.html) embeds three fictional [Idea Gate inputs](https://github.com/shizhen-yi/agent-field-checks/tree/61ef81ceb8b546d0413ad91a15e28b7b7d0010ce/skills/idea-gate/examples) and the JSON returned by `python3 scripts/check.py --explain examples/reply-pending.json`, `reply-yes.json` and `reply-no.json` from the same revision. Neon suggested the stitched frame around known outcomes and reviewed the bilingual opening. The preview is a screenshot of the exercise.

The F7 battery exercise uses fictional records from the [two-pack guide](https://github.com/shizhen-yi/agent-field-checks/blob/b5d8b5b1126bca9ad93bbb253158b4394a8be2c1/docs/sku-review.md). It links to the author’s [SKU Claim Review contribution](https://github.com/sickn33/agentic-awesome-skills/blob/v22.8.0/skills/sku-claim-review/SKILL.md) in Agentic Awesome Skills.

The [copy editing exercise](https://shizhen-yi.github.io/shizhen-yi/field-checks/copy-review/) adapts a material conflict from a synthetic AI comparison. The new products, wording, illustration and case files were made for this article. The two evaluators were AI sessions. The examples document one failure, without an accuracy or user adoption claim. Neon advised on the layout and exercise ideas. Use `python3 tools/check_copy_examples.py` to replay the 12 prepared inputs against the bundled Claim Match script.

## Local tools

- [Agent Handoff Check · ce258dcb](https://github.com/shizhen-yi/agent-handoff-check/tree/ce258dcb3eea8038d52b46eee5e5072e4ffef85c) · [Trace the receipt](docs/agent-handoff-check/receipt.html) or [review an interrupted transfer](docs/agent-handoff-check/index.html#T02). Run `python3 build_receipt.py receipt.html` for a byte-identical copy of the three fictional handoffs and their Python results. Neon advised on the numbered records and source switch. Run `python3 eval/replay.py --html reader.html` to check the 24 original cases. The gallery uses the same `DATA` block, with site navigation and a fallback for browsers without scripting. [Compare two exports](docs/agent-handoff-check/copies.html) comes from `python3 build_copies.py copies.html` with share metadata and a screenshot of the fictional example added here.
- [Skillpack · 65966ba5](https://github.com/shizhen-yi/skillpack/tree/65966ba5480d8419e1ebd247faafe51f6d920c48) · [Preview file changes and roll back](docs/skillpack/index.html#upgrade). Run `python3 tools/build.py --out demo-kit` in the linked checkout with an empty output directory. The [download](docs/skillpack/skillpack-kit.zip) matches the generated demo ZIP byte for byte. The repository contains the source and tests.

Neither pinned checkout includes a top-level LICENSE file. Check the project terms before reusing its contents.

From the gallery root, run `python3 tools/check_sources.py .` to compare the project links in this guide and the profile, check local Markdown links and verify the ZIP against its published digest. The check runs offline. It does not check remote URLs.

## Link previews

The [preview images](docs/previews/) are 1200 × 630 captures of the public examples with fictional data. The [sitemap](docs/sitemap.xml) points to public pages and omits feedback drafts. Run `python3 tools/check_previews.py` to check page metadata, image sizes and the two gallery language links without executing JavaScript. This check cannot establish whether a search engine indexed a page or a social platform refreshed its cache.

### Feedback on two hosted tools

The gallery adds an optional [feedback draft](docs/feedback/index.html) to [Batch receipts](docs/batch-proof/receipts.html) and [Meeting Owner Pairs comparison](docs/before-you-act/compare.html). The links carry only a fixed project and task plus the display language. Neither tool attaches files, scores or predictions. The new tab starts with a blank outcome. A visitor can review a note locally, then choose whether to open a public GitHub issue draft. The standalone release and the Hugging Face Space keep their own footers.

### Two runs, one name

[Receipt replay](docs/batch-proof/same-name.html) compares Pinbench [465d770](https://github.com/ocarlsen/pinbench/commit/465d7705eda3ff5af5e9f87eaff27ad512d43180) with the [merged fix](https://github.com/ocarlsen/pinbench/commit/450512b5732005ff7ca17a9d406b7741b855ab4c). The recorded outputs come from local Python processes with a mock batch handler. The harness adds writer labels and pauses the second writer during planning. No provider requests or private run data are included. [Tests and review](https://github.com/ocarlsen/pinbench/pull/50).

[Review budget](docs/ai-pm/workflow.html?lang=en#lab) uses the [AI PM reader and local calculation](https://github.com/shizhen-yi/ai-pm-skill/tree/877ab7b677e7f43054e9f42eebb2408c6f39741c/tools). The hosted and offline exercises share the same study records. Saving a file adds five local numbers to three fictional excerpts. No calculation inputs are sent to the feedback page.

[Before you sign off](docs/ai-pm/sign-off.html?lang=en) is a bilingual, fictional newsroom exercise based on the [Review Lab sample](https://github.com/shizhen-yi/ai-pm-skill/blob/877ab7b677e7f43054e9f42eebb2408c6f39741c/examples/review-input.json). It starts at 158 drafts to isolate the two differences in the release terms. Each draft receives a human review. You can change any of four fields and export the inputs for the [local checker](https://github.com/shizhen-yi/ai-pm-skill/releases/tag/review-lab-v1). The page makes no model calls and sends no decisions to the feedback form.

[Reopen a review](docs/ai-pm/workflow.html?lang=en#lab) reads the five budget figures and two editable terms from either exercise on this device. The offline pair is available in [Review Lab v2](https://github.com/shizhen-yi/ai-pm-skill/releases/tag/review-lab-v2). The [original Space](https://huggingface.co/spaces/zackshizhenyi/before-you-sign-off) produces compatible JSON. The workflow study and its recorded scores are unchanged.

### Cut the music. Cut the credit?

[Cut Credits](docs/field-checks/cues.html) uses three original fictional edits of *Night Bus* ([hold](https://github.com/shizhen-yi/agent-field-checks/blob/a4eba0e7572542321015425b661e95c125331aa3/skills/cut-credits/examples/cue-hold.json), [keep](https://github.com/shizhen-yi/agent-field-checks/blob/a4eba0e7572542321015425b661e95c125331aa3/skills/cut-credits/examples/cue-keep.json), [drop](https://github.com/shizhen-yi/agent-field-checks/blob/a4eba0e7572542321015425b661e95c125331aa3/skills/cut-credits/examples/cue-drop.json)). The printable views and plain-text drafts come from [Cut Credits 1.1.0](https://github.com/shizhen-yi/agent-field-checks/blob/a4eba0e7572542321015425b661e95c125331aa3/skills/cut-credits/scripts/check.py). The example page ships those outputs and uses no uploaded media. Gemini Neon suggested the paper ledger, hold stamp and three-stage comparison. A review box records a claim. The person preparing the credits still checks the sources and permissions.

### Save two simulated captures

[Signal Cube](docs/signal-cube/en.html) draws [the same comparison image](https://github.com/shizhen-yi/signal-cube/blob/160e59a1cd24dbfb811a3d6888d2a7a31b43a739/comparison.js) in the hosted and offline viewers. Each 240 × 240 capture is drawn once at its own size. The strip shows the difference from A to B. Host frames and simulation scores are unchanged. Gemini Neon advised on the layout, labels and bilingual introduction.

### One litre. Who packed it?

[Claim Match](docs/field-checks/litre.html) uses a [fictional six-row worksheet](https://github.com/shizhen-yi/agent-field-checks/blob/35fdffffb0966ad27a5c244e6c910bf5050d7eb8/skills/claim-match/examples/multipack.csv) and a browser version of the [local checker](https://github.com/shizhen-yi/agent-field-checks/blob/35fdffffb0966ad27a5c244e6c910bf5050d7eb8/skills/claim-match/scripts/multipack.py). The grouping exercise follows the [Merchant Center multipack examples](https://support.google.com/merchants/answer/6324488?hl=en). The worksheet's omit marker and review labels are internal conventions. Each bottle illustration represents a declared quantity, and supplier evidence still needs human review. Gemini Neon advised on the shelf illustration and bilingual introduction.

### Where did 180 mL go?

[The grader](docs/field-checks/packing-test.html) replays [two recorded responses](https://github.com/shizhen-yi/agent-field-checks/tree/ed2f2d9278d7fd2646f896034c81b26218bac95b/eval/packaging) to 32 fictional supply notes. The direct run labelled each field. The second returned facts for a local checker. The primary measure is exact paired decisions. Source retention was examined after inspecting the outputs. The input-only task download excludes the answer key, and the offline kit includes it. Gemini Neon advised on the exercise and bilingual opening.

## Claim Match source questions

[The held row](docs/field-checks/litre.html?case=hold) uses the fictional HOLD sample. It preserves entered source fields in a separate questions CSV. The draft cannot fill a source gap. See the [source fields](https://github.com/shizhen-yi/agent-field-checks/blob/main/skills/claim-match/format.md#source-questions) and [24-case trial](https://github.com/shizhen-yi/agent-field-checks/tree/main/eval/retention).
