# Try one of 12 Codex Skills

[中文](SKILLS.zh-CN.md) · [All projects](README.md) · [Jump to five paired examples](#five-paired-examples)

**Start in the browser.** [159 reviews](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=en#lab) · [A suspect growth rate](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#report) · [A one-time exception](https://shizhen-yi.github.io/shizhen-yi/scope-memory/)

**To run one locally**, use a fresh project folder with Node.js 22.20+, Git and Python 3.13. Review the linked source first. The first command downloads one Skill using the [Skills CLI](https://github.com/vercel-labs/skills) into `.agents/skills/` in this project. The remaining commands run fictional examples offline. Use a POSIX shell and run each command from your project root.

These commands exercise the Python helpers directly. Automatic Skill selection depends on your host.

## How many reviews can we afford?

[`ai-pm`](https://github.com/shizhen-yi/ai-pm-skill/blob/main/SKILL.md) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=en#lab)

At 159 reviews the saving is **949.50**, short by **0.50**. The maximum is **158**. The same sample flags two places where the release documents disagree.

```sh
npx skills@1.11.0 add shizhen-yi/ai-pm-skill --skill ai-pm --project --agent codex --copy --no-telemetry
python3 .agents/skills/ai-pm/tools/try_review.py --lang en
```

## The total is right. Is the growth rate?

[`trace-weekly-report`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/trace-weekly-report) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#report)

Look for `review` and two discrepancies. Net sales are **281**. The prior rows add to **250**, so growth is **12.4%** if the periods are comparable. The draft used 200 and got 40.5%.

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill trace-weekly-report --project --agent codex --copy --no-telemetry
python3 .agents/skills/trace-weekly-report/scripts/trace_report.py .agents/skills/trace-weekly-report/examples/wrong-base.json
```

## Does “just this once” stick?

[`scope-memory`](https://github.com/shizhen-yi/scope-memory/tree/main/skills/scope-memory) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/scope-memory/)

The first read uses the one-off English preference. The next read returns `Chinese` with evidence `[1]`. Replay leaves no persistent store.

```sh
npx skills@1.11.0 add shizhen-yi/scope-memory --skill scope-memory --project --agent codex --copy --no-telemetry
python3 .agents/skills/scope-memory/scripts/scope_memory.py replay .agents/skills/scope-memory/examples/demo.json
```

## Who agreed to send it on Monday?

[`meeting-ownership`](https://github.com/shizhen-yi/before-you-act/tree/main/skills/meeting-ownership) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/before-you-act/#meeting)

Find `m4` and `m5`. Mina takes over, then moves delivery to Monday. `ok` confirms the structure and citation locations. You still need to read what Mina agreed to.

```sh
npx skills@1.11.0 add shizhen-yi/before-you-act --skill meeting-ownership --project --agent codex --copy --no-telemetry
python3 .agents/skills/meeting-ownership/scripts/owner.py .agents/skills/meeting-ownership/examples/demo.json --check .agents/skills/meeting-ownership/examples/proposed.json
```

## Which source can this reader see?

[`scope-before-search`](https://github.com/shizhen-yi/before-you-act/tree/main/skills/scope-before-search) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/before-you-act/#scope)

The sample returns `answer` and cites `north-blue-lantern`. A live system must supply identity and access rules independently of the question.

```sh
npx skills@1.11.0 add shizhen-yi/before-you-act --skill scope-before-search --project --agent codex --copy --no-telemetry
python3 .agents/skills/scope-before-search/scripts/scope.py .agents/skills/scope-before-search/examples/demo.json
```

## Did the interviewee really say 30%?

[`interview-evidence`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/interview-evidence) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#interview)

Look for `own-work` and `team-result`, then the follow-up about a baseline. The speaker made a triage sheet. The team spotted duplicates sooner. Neither excerpt supplies a percentage.

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill interview-evidence --project --agent codex --copy --no-telemetry
python3 .agents/skills/interview-evidence/scripts/review.py .agents/skills/interview-evidence/examples/demo.json --lang en
```

## What did the shorter sentence lose?

[`edit-with-voice`](https://github.com/shizhen-yi/evidence-skills/tree/main/skills/edit-with-voice) · [Try in browser](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#edit)

The review locates four sentences. Read item 4 for “about 12.5%” and the unfinished sample run. The command prints a review and leaves the draft untouched.

```sh
npx skills@1.11.0 add shizhen-yi/evidence-skills --skill edit-with-voice --project --agent codex --copy --no-telemetry
python3 .agents/skills/edit-with-voice/scripts/review_edit.py .agents/skills/edit-with-voice/examples/fictional-bilingual-draft.txt
```

## Five paired examples

Expand one question to install just that Skill. The next two commands run the same check on different inputs. The first example contains a deliberate problem. A response like `reject` or `repair` means the check caught it. Compare the second result with the values above each command block.

<details>
<summary><code>claim-match</code> · Does this cup come with a lid?</summary>

[Review the source](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/claim-match) · [Try both cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=en&case=claim-match)

Expect `reject` for `demo.json` and `ready` for `ready.json`.

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill claim-match --project --agent codex --copy --no-telemetry
python3 .agents/skills/claim-match/scripts/check.py .agents/skills/claim-match/examples/demo.json
python3 .agents/skills/claim-match/scripts/check.py .agents/skills/claim-match/examples/ready.json
```

</details>

<details>
<summary><code>cut-credits</code> · Which credits change with the shot?</summary>

[Review the source](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/cut-credits) · [Try both cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=en&case=cut-credits)

Expect `review_required` for `demo.json` and `ready` for `ready.json`.

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill cut-credits --project --agent codex --copy --no-telemetry
python3 .agents/skills/cut-credits/scripts/check.py .agents/skills/cut-credits/examples/demo.json
python3 .agents/skills/cut-credits/scripts/check.py .agents/skills/cut-credits/examples/ready.json
```

</details>

<details>
<summary><code>idea-gate</code> · Did anyone come back after the first try?</summary>

[Review the source](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/idea-gate) · [Try both cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=en&case=idea-gate)

Expect `stop` for `demo.json` and `pilot` for `ready.json`.

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill idea-gate --project --agent codex --copy --no-telemetry
python3 .agents/skills/idea-gate/scripts/check.py .agents/skills/idea-gate/examples/demo.json
python3 .agents/skills/idea-gate/scripts/check.py .agents/skills/idea-gate/examples/ready.json
```

</details>

<details>
<summary><code>restore-drill</code> · All files match. Why won't the export open?</summary>

[Review the source](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/restore-drill) · [Try both cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=en&case=restore-drill)

Expect `repair` for `demo.json` and `ready` for `ready.json`.

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill restore-drill --project --agent codex --copy --no-telemetry
python3 .agents/skills/restore-drill/scripts/check.py .agents/skills/restore-drill/examples/demo.json
python3 .agents/skills/restore-drill/scripts/check.py .agents/skills/restore-drill/examples/ready.json
```

</details>

<details>
<summary><code>signal-panel</code> · Should a delayed press still count?</summary>

[Review the source](https://github.com/shizhen-yi/agent-field-checks/tree/main/skills/signal-panel) · [Try both cases](https://shizhen-yi.github.io/shizhen-yi/field-checks/?lang=en&case=signal-panel)

Expect `recovery_required` for `demo.json` and `ready` for `ready.json`.

```sh
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx skills@1.11.0 add shizhen-yi/agent-field-checks --skill signal-panel --project --agent codex --copy --no-telemetry
python3 .agents/skills/signal-panel/scripts/check.py .agents/skills/signal-panel/examples/demo.json
python3 .agents/skills/signal-panel/scripts/check.py .agents/skills/signal-panel/examples/ready.json
```

</details>

**Did your result differ?** [Share the Skill name, the step and the result you expected](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en). Use fictional examples and leave out personal data and local paths.
