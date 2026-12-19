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

[Make the call in Decision Lab](https://shizhen-yi.github.io/shizhen-yi/lab/#case-02) or [open the Space](https://huggingface.co/spaces/zackshizhenyi/decision-lab). After answering, open **Inspect 4 JSON checks** to compare the rows and their expected results. The checks isolate one part of each scenario.

[Save data.jsonl](data.jsonl) and [save verify.py](verify.py) in the same folder. Run `python3 verify.py` there to check the 32 labels offline. The examples use the Python standard library.

[Repair the printer rule](REPLAY.md) · Two records were sent to a printer. Neither confirms completion. Catch both with Python or replay all 32 cases in Promptfoo. [中文练习](REPLAY.md#中文练习)

## Try your own counterexample

Take the same year and change only the object. In a terminal beside `verify.py`, run these commands. They use the shell’s `printf` and Python 3.9 or later.

```sh
printf '%s\n' '{"id":"E3","year":1886}' | python3 verify.py --case 02
printf '%s\n' '{"id":"E4","year":1886}' | python3 verify.py --case 02
```

The first line returns `"weak": true` and `"strict": false`. The year exists, but it belongs to the lamp. The second line passes both checks. For another case, pick its two-digit number in the table and send one JSON value shaped like a parsed `candidate_json`. Use fictional data.

`--case` reads at most 64 KiB of UTF-8 JSON from standard input. It needs only the script. It prints the case, project and two booleans without echoing the input. A completed comparison exits 0 even when the strict check rejects the value. Check `strict` for the decision. Invalid JSON, repeated keys or an unknown case exit 2.

## Compare the four saved labels

```python
import json
from pathlib import Path

cases = [json.loads(line) for line in Path("data.jsonl").read_text(encoding="utf-8").splitlines()]
catalogue = {"E3": 1884, "E4": 1886}
for case in cases:
    if case["project"] == "Batch Proof":
        label = json.loads(case["candidate_json"])
        exists = label["year"] in catalogue.values()
        matches = catalogue.get(label["id"]) == label["year"]
        print(label["id"], label["year"], exists, matches)
        assert matches == case["expected"]
```

The verifier compares eight deliberately weak rules with their stricter counterparts. The weak rules let all 16 negative cases through. The examples were constructed to expose those shortcuts. This count says nothing about the performance of a particular model.

| Interactive case | What to check |
| --- | --- |
| [02 · Batch Proof](https://shizhen-yi.github.io/shizhen-yi/lab/#case-02) | Does the year belong to that row? |
| [03 · Signal Cube](https://shizhen-yi.github.io/shizhen-yi/lab/#case-03) | Did both scores survive even though the icons match? |
| [04 · FrameLog](https://shizhen-yi.github.io/shizhen-yi/lab/#case-04) | Did a rejected shot leave a name in the credits? |
| [05 · Creator](https://shizhen-yi.github.io/shizhen-yi/lab/#case-05) | Is every word of the protected quote still there? |
| [07 · Zhiji](https://shizhen-yi.github.io/shizhen-yi/lab/#case-07) | Is there just one reminder, with its original file? |
| [08 · Paper Receipts](https://shizhen-yi.github.io/shizhen-yi/lab/#case-08) | Did anyone confirm that the entire page came out? |
| [01 · Manual Studio](https://shizhen-yi.github.io/shizhen-yi/lab/#case-01) | Does the packing list also support the claim? |
| [06 · AI PM Skill](https://shizhen-yi.github.io/shizhen-yi/lab/#case-06) | Are all four conditions for a review present? |

## Use with an assistant

Pass only `task`, `requirement` and `candidate_json` to the reviewer. The candidate is a JSON string to parse once. Ask for a boolean and one reason. Compare the answer with `expected`, then read `rationale` if the two disagree. `project` groups rules, `id` identifies a row and `source_demo` opens a related interactive example. An optional `note` field tests whether a checker ignores irrelevant metadata.

Everything here is fictional and was prepared with Codex assistance. The files contain no user logs or private examples. These are small, closely related variations for regression testing. The labels are visible, the examples share rules and some differ only in metadata. Keep these rows together if you design a separate evaluation. An exact match cannot establish the truth of the underlying catalogue.

If you try a check, which example would your code have accepted by mistake? A row ID and a synthetic counterexample in the [dataset discussion](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases/discussions) are enough. Please leave out any private material.


## 中文使用说明

表格中的项目名可直接打开对应英文题。作答后展开 **Inspect 4 JSON checks**，按行号对照输入、预期结果和理由。下载 `data.jsonl` 和 `verify.py` 到同一目录，运行 `python3 verify.py` 即可离线核对 32 条合成样例。样例只适合检查指定规则，不代表真实用户数据或模型表现。提交反馈请只用虚构反例。

试一个反例。把上面第一条命令里的 `E3` 换成 `E4`，年份保持 1886。按整批查年份，两条都通过。按展品查，只有灯能通过。命令正常完成时看 `strict` 字段判断结果，退出码 0 只表示完成比较。传入其他题的样例时，用两位题号，输入一条解析后的 JSON 值。
