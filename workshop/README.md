# Decision Lab · review a coding agent’s acceptance tests

[Run the Python companion](decision-review-cases/README.md) · Check 32 synthetic examples offline, or [browse the rows on Hugging Face](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases).

[Fix a rule that reports an unconfirmed print job as complete](decision-review-cases/REPLAY.md) · Python exercise with optional Promptfoo replay. [中文练习](decision-review-cases/REPLAY.md#中文练习)

A coding assistant proposes this check for an exhibition label.

```js
const catalogue = { E3: 1884, E4: 1886 };
const valid = label => Object.values(catalogue).includes(label.year);
```

The test for the clock passes with `{ id: 'E3', year: 1884 }`. Now try 1886. It passes again. The assistant answered “does this year exist anywhere?” The actual requirement is “does it belong to this object?”

## Try the review

1. Make a decision in [case 02 of Decision Lab](https://shizhen-yi.github.io/shizhen-yi/lab/#case-02). Check the explanation after you choose.
2. Inspect [review.mjs](review.mjs). Save this one file and run the commands below in its directory with Node.js 20 or later. There are no packages to install. The script uses synthetic data, makes no network requests and writes no files.
3. Run the weaker check, propose a fix and compare it with the reference. A nonzero exit on the first command is intentional.

```sh
node review.mjs weak 2
node review.mjs check 2
node review.mjs check
```

The first command accepts the wrong year and an unknown object, so only **1/3** checks pass. The reference requires an own property for the object ID and compares its year directly. It passes **3/3**. The last command checks all eight scenarios.

## Test a different label in Python

Download [verify.py](decision-review-cases/verify.py) or use the copy in `decision-review-cases/`. Run this command from the directory containing the script.

```sh
printf '%s\n' '{"id":"E3","year":1886}' | python3 verify.py --case 02
```

Change only the object ID to `E4`. See which answer changes. [All eight cases and JSON input rules](decision-review-cases/README.md#try-your-own-counterexample) are available in the companion. Node uses three examples per case. The Python companion uses four and accepts one additional synthetic input at a time. Some input shapes differ, so use each exercise’s own examples.

**中文试用**　[打开第 2 题](https://shizhen-yi.github.io/shizhen-yi/lab/#case-02)，在上面的命令中把 `E3` 改成 `E4`。同一年份为什么能给灯，不能给钟？对比 `weak` 和 `strict` 两项结果，再试一个虚构的展品编号。

## Try this with a coding assistant

Give your assistant the requirement, the weak function and the valid example from a single case. Keep the reference and the two invalid examples aside. Try the following prompt.

> Write a failing test for a plausible output that this check accepts by mistake. Preserve the valid input. Explain what identifies the source of truth, then suggest the smallest change to the check. Keep the test data synthetic and avoid external services.

Insert the proposed function into a local copy as `check`. Run the three checks again, then add a new passing case that changes a value the rule should ignore. For case 02, try `{ id: 'E4', year: 1886 }`. A patch hardcoded to 1884 passes the first three examples and fails this one. That is the point of holding a case back.

| Case | What the weak test misses | Next thing to test |
| --- | --- | --- |
| 01 · Manual Studio | The spec and draft repeat one claim. | Remove the independent packing list. |
| 02 · Batch Proof | The value belongs to another row. | Change both the ID and the year to the other valid pair. |
| 03 · Signal Cube | Two frames have identical arc counts and different scores. | Drop the second reading. |
| 04 · FrameLog | A previous credit survives a replacement. | Reorder A and C without duplicating either. |
| 05 · Creator | Two keywords survive a change to the quote. | Replace a single pronoun. |
| 06 · AI PM Skill | A request alone passes the readiness check. | Confirm the owner but leave rollback untested. |
| 07 · Zhiji | The corrected task exists alongside a stale duplicate. | Lose the attachment during the update. |
| 08 · Paper Receipts | Sending a job says nothing about its completion. | Set the receipt to unknown. |

Run `node --test tests/test_types.mjs` and `python3 -B -m unittest discover -s tests` from this directory to check boundary inputs, including a boolean task ID and numeric approval flags.

The functions check the rules of these fictional cases. They are teaching examples. Real integrations need schema checks, provenance, permission enforcement and domain-specific recovery. The results describe these fixed examples only. They do not measure model accuracy or production reliability.

Found a counterexample? [Share the case number and a synthetic input](https://huggingface.co/spaces/zackshizhenyi/decision-lab/discussions/1). Please omit real records and credentials.

Created with Codex assistance. Free to view and run. This workshop has no separate open-source license.
