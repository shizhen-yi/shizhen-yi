# Try one of seven Codex Skills

[中文](SKILLS.zh-CN.md) · [All projects](README.md)

**Start in the browser.** [159 reviews](https://shizhen-yi.github.io/shizhen-yi/ai-pm/workflow.html?lang=en#lab) · [A suspect growth rate](https://shizhen-yi.github.io/shizhen-yi/evidence-skills/#report) · [A one-time exception](https://shizhen-yi.github.io/shizhen-yi/scope-memory/)

**To run one locally**, use a fresh project folder with Node.js 22.20+ and Python 3.13. Review the linked source first. The first command downloads one Skill using the [Skills CLI](https://github.com/vercel-labs/skills) into `.agents/skills/` in this project. The second runs its fictional example offline. Run both from the project root.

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

**Did your result differ?** [Share the Skill name, the step and the result you expected](https://shizhen-yi.github.io/shizhen-yi/feedback/?lang=en). Use fictional examples and leave out personal data and local paths.
