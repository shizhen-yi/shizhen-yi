---
pretty_name: Decision Review Cases
language:
- en
tags:
- synthetic
- evaluation
- unit-testing
- software-engineering
size_categories:
- n<1K
configs:
- config_name: default
  data_files:
  - split: test
    path: data.jsonl
---

# The year is right. The clock is wrong.

A museum catalogue has a clock from 1884 and a lamp from 1886. An assistant dates both objects to 1886. A test that looks up each year in the catalogue happily accepts both labels.

Change the test to look up the **object first**. Now it catches the clock and leaves the lamp alone. [Try the four-label example in a browser](https://shizhen-yi.github.io/shizhen-yi/batch-proof/).

This dataset contains **32 synthetic regression cases** for people writing tests for structured outputs. Eight small product exercises each contribute two valid candidates and two near misses. One Python file checks the labels. It uses the standard library and runs offline.

## Try a pair

```python
import json
from pathlib import Path

cases = [json.loads(line) for line in Path("data.jsonl").read_text().splitlines()]
catalogue = {"E3": 1884, "E4": 1886}
for case in cases:
    if case["project"] == "Batch Proof":
        label = json.loads(case["candidate_json"])
        exists = label["year"] in catalogue.values()
        matches = catalogue.get(label["id"]) == label["year"]
        print(label["id"], label["year"], exists, matches)
        assert matches == case["expected"]
```

Save `data.jsonl` and `verify.py` in the same folder. Run `python3 verify.py` to compare eight deliberately weak rules with their stricter counterparts. The weak rules let all 16 negative cases through. The examples were constructed to expose those shortcuts. This count says nothing about the performance of a particular model.

| Exercise | What to check |
| --- | --- |
| Batch Proof | Does the year belong to that row? |
| Signal Cube | Did both scores survive even though the icons match? |
| FrameLog | Did a rejected shot leave a name in the credits? |
| Creator | Is every word of the protected quote still there? |
| Zhiji | Is there just one reminder, with its original file? |
| Paper Receipts | Did anyone confirm that the entire page came out? |
| Manual Studio | Does the packing list also support the claim? |
| AI PM Skill | Are all four conditions for a review present? |

## Use with an assistant

Pass only `task`, `requirement` and `candidate_json` to the reviewer. The candidate is a JSON string to parse once. Ask for a boolean and one reason. Compare the answer with `expected`, then read `rationale` if the two disagree. `project` groups rules, `id` identifies a row and `source_demo` opens a related interactive example. An optional `note` field tests whether a checker ignores irrelevant metadata.

Everything here is fictional and was prepared with Codex assistance. The files contain no user logs or private examples. These are small, closely related variations for regression testing. The labels are visible, the examples share rules and some differ only in metadata. Keep these rows together if you design a separate evaluation. An exact match cannot establish the truth of the underlying catalogue.

If you try a check, which example would your code have accepted by mistake? A row ID and a synthetic counterexample in the Community tab are enough. Please leave out any private material.
