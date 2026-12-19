# 12 个 Codex Skill，选一个试试

[English](SKILLS.md) · [全部项目](README.md) · [跳到五组对照样例](#五组对照样例)

**先在浏览器试。** [复核 159 件](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=zh#lab) · [周报增幅](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#report) · [只改一次](https://shizhen-yi.github.io/shizhen-yi/scope-memory/?lang=zh)

**想在本地复现**，请准备一个空项目目录、Node.js 22.20 以上版本、Git 和 Python 3.13。先查看所选 Skill 的源码。第一行通过 [Skills CLI](https://github.com/vercel-labs/skills) 联网安装到项目内的 `.agents/skills/`，后续命令离线运行虚构样例。请在项目根目录用兼容 POSIX 的终端执行。

以下命令直接运行 Python 脚本。宿主能否自动选中 Skill 还需单独验证。

## 最多能复核多少件？

[`ai-pm`](https://github.com/shizhen-yi/ai-pm-skill/blob/main/SKILL.md) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=zh#lab)

复核 159 件能省 **949.50**，离目标差 **0.50**。最多复核 **158** 件。再往下看，三个版本的文档还有两处说法需要核对。

```sh
npx skills@1.11.0 add shizhen-yi/ai-pm-skill --skill ai-pm --project --agent codex --copy --no-telemetry
python3 .agents/skills/ai-pm/tools/try_review.py --lang zh
```

## 净额算对了，增幅呢？

[`trace-weekly-report`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/trace-weekly-report) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#report)

应看到 `review` 和两项差异。净销售额是 **281**，上期明细合计 **250**。两期口径一致时，增幅应为 **12.4%**。原稿用了 200，算出了 40.5%。

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill trace-weekly-report --project --agent codex --copy --no-telemetry
python3 .agents/skills/trace-weekly-report/scripts/trace_report.py .agents/skills/trace-weekly-report/examples/wrong-base.json
```

## 只改这一次，下周呢？

[`scope-memory`](https://github.com/shizhen-yi/scope-memory/tree/main/skills/scope-memory) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/scope-memory/?lang=zh)

第一次读取用完英文例外，第二次返回 `Chinese`，依据是 `[1]`。回放不会创建持久记忆。

```sh
npx skills@1.11.0 add shizhen-yi/scope-memory --skill scope-memory --project --agent codex --copy --no-telemetry
python3 .agents/skills/scope-memory/scripts/scope_memory.py replay .agents/skills/scope-memory/examples/demo.json
```

## 谁答应周一发？

[`meeting-ownership`](https://github.com/shizhen-yi/before-you-act/tree/main/skills/meeting-ownership) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/before-you-act/?lang=zh#meeting)

找到 `m4` 和 `m5`。Mina 先接手，再把发送时间改到周一。`ok` 只说明结构和引文位置通过检查，承诺内容还要读原话。

```sh
npx skills@1.11.0 add shizhen-yi/before-you-act --skill meeting-ownership --project --agent codex --copy --no-telemetry
python3 .agents/skills/meeting-ownership/scripts/owner.py .agents/skills/meeting-ownership/examples/demo.json --check .agents/skills/meeting-ownership/examples/proposed.json
```

## 这位读者能看哪条资料？

[`scope-before-search`](https://github.com/shizhen-yi/before-you-act/tree/main/skills/scope-before-search) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/before-you-act/?lang=zh#scope)

样例返回 `answer`，依据为 `north-blue-lantern`。实际使用时，身份与权限要从系统取得，不能采信问题里自报的权限。

```sh
npx skills@1.11.0 add shizhen-yi/before-you-act --skill scope-before-search --project --agent codex --copy --no-telemetry
python3 .agents/skills/scope-before-search/scripts/scope.py .agents/skills/scope-before-search/examples/demo.json
```

## 受访者说过 30% 吗？

[`interview-evidence`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/interview-evidence) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#interview)

核对 `own-work` 和 `team-result`，再找关于基线的追问。个人做了分诊表，团队更早发现重复工单。两段原话都没给出百分比。

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill interview-evidence --project --agent codex --copy --no-telemetry
python3 .agents/skills/interview-evidence/scripts/review.py .agents/skills/interview-evidence/examples/demo.json --lang en
```

## 缩句丢了什么？

[`edit-with-voice`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/edit-with-voice) · [在线试一试](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/?lang=zh#edit)

结果会定位四句话。看第 2 句的“大约”和“样本还没跑完”，再看第 4 句英文原文。命令只打印审阅记录，原稿保持不变。

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill edit-with-voice --project --agent codex --copy --no-telemetry
python3 .agents/skills/edit-with-voice/scripts/review_edit.py .agents/skills/edit-with-voice/examples/fictional-bilingual-draft.txt
```

## 五组对照样例

展开一项，只安装你想试的 Skill。后两行用同一脚本核对两份虚构材料。第一份故意留了问题，看到 `reject` 或 `repair` 说明检查器发现了它。第二份是对照，结果见每组命令上方。

<details>
<summary><code>claim-match</code> · 这款杯子真的带盖吗？</summary>

[查看源码](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/claim-match) · [在线试两种结果](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=claim-match)

样例 `demo.json` 预期返回 `reject`，改用 `ready.json` 后返回 `ready`。

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill claim-match --project --agent codex --copy --no-telemetry
python3 .agents/skills/claim-match/scripts/check.py .agents/skills/claim-match/examples/demo.json
python3 .agents/skills/claim-match/scripts/check.py .agents/skills/claim-match/examples/ready.json
```

</details>

<details>
<summary><code>cut-credits</code> · 换掉一段镜头，署名也要换吗？</summary>

[查看源码](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/cut-credits) · [在线试两种结果](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=cut-credits)

样例 `demo.json` 预期返回 `review_required`，改用 `ready.json` 后返回 `ready`。

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill cut-credits --project --agent codex --copy --no-telemetry
python3 .agents/skills/cut-credits/scripts/check.py .agents/skills/cut-credits/examples/demo.json
python3 .agents/skills/cut-credits/scripts/check.py .agents/skills/cut-credits/examples/ready.json
```

</details>

<details>
<summary><code>idea-gate</code> · 试过一次后，有人回来用吗？</summary>

[查看源码](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/idea-gate) · [在线试两种结果](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=idea-gate)

样例 `demo.json` 预期返回 `stop`，改用 `ready.json` 后返回 `pilot`。

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill idea-gate --project --agent codex --copy --no-telemetry
python3 .agents/skills/idea-gate/scripts/check.py .agents/skills/idea-gate/examples/demo.json
python3 .agents/skills/idea-gate/scripts/check.py .agents/skills/idea-gate/examples/ready.json
```

</details>

<details>
<summary><code>restore-drill</code> · 文件都对得上，为什么还是打不开？</summary>

[查看源码](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/restore-drill) · [在线试两种结果](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=restore-drill)

样例 `demo.json` 预期返回 `repair`，改用 `ready.json` 后返回 `ready`。

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill restore-drill --project --agent codex --copy --no-telemetry
python3 .agents/skills/restore-drill/scripts/check.py .agents/skills/restore-drill/examples/demo.json
python3 .agents/skills/restore-drill/scripts/check.py .agents/skills/restore-drill/examples/ready.json
```

</details>

<details>
<summary><code>signal-panel</code> · 断线前按的按钮，重连后还算数吗？</summary>

[查看源码](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/signal-panel) · [在线试两种结果](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=zh&case=signal-panel)

样例 `demo.json` 预期返回 `recovery_required`，改用 `ready.json` 后返回 `ready`。

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill signal-panel --project --agent codex --copy --no-telemetry
python3 .agents/skills/signal-panel/scripts/check.py .agents/skills/signal-panel/examples/demo.json
python3 .agents/skills/signal-panel/scripts/check.py .agents/skills/signal-panel/examples/ready.json
```

</details>

**结果不一样？** [告诉我 Skill 名、卡住的步骤和你预期的结果](https://shizhen-yi.github.io/shizhen-yi/feedback/)。请用虚构例子，去掉个人信息和本地路径。
