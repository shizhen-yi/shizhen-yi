# Did the page print?

The queue says `{"sent":true,"complete":null}`. The assistant says the job is finished. Which line of the test let that through?

[中文练习](#中文练习) · [Try the decision in a browser](https://shizhen-yi.github.io/shizhen-yi/lab/#case-08)

## Repair one rule

Place [replay.py](replay.py), [verify.py](verify.py) and [data.jsonl](data.jsonl) in the same folder. Run this command there with Python 3.9 or later. The exercise uses the standard library.

```sh
python3 replay.py trial --check
```

Expect an exit code of **1** and two mismatches. In `r2c9` the printer reports `false`. In `w6j4` it reports `null`. Neither confirms completion. Only the first explicitly says it did not complete.

Edit the `trial` function in your own copy of `replay.py`. It checks dispatch and stops there. Make it require a positive completion signal as well. Leave the cases and `verify.py` untouched. Run the command again. You should see `32 cases, 0 mismatches` and exit code **0**.

<details>
<summary>Show the change</summary>

Replace the return statement inside the Paper Receipts branch with this line.

```python
return isinstance(candidate, dict) and candidate.get("sent") is True and candidate.get("complete") is True
```

Using `is True` keeps the number `1` out. Try a separate input with `printf '%s\n' '{"sent":true,"complete":1}' | python3 verify.py --case 08` in a POSIX shell. This command compares the two reference rules.

</details>

## Replay in Promptfoo

If you already use [Promptfoo](https://www.promptfoo.dev/docs/configuration/reference/), you can inspect each mismatch there. The optional runner needs Node.js and a working Python installation. Tested with Promptfoo 0.128.0, Node.js 24.24.0 and Python 3.13. Run the commands in the same folder, with fresh filenames for the two generated files.

```sh
export PROMPTFOO_DISABLE_TELEMETRY=1 PROMPTFOO_DISABLE_UPDATE=1
python3 replay.py trial > trial.json
promptfoo eval -c trial.json --no-cache --no-write -o trial-out.json
```

Use a POSIX shell. The last command writes `trial-out.json`. It exits **100** for the original two failed checks and **0** after the repair on the tested version. Rerun it after editing `trial`. A runner error is different from a mismatched verdict. Check the error count in the summary.

| Rule passed to replay.py | What it checks | Mismatches among 32 fixtures |
| --- | --- | ---: |
| `weak` | Eight deliberately permissive rules | 16 |
| `trial` | The printer rule you edit, plus seven reference rules | 2 before the edit, 0 after |
| `strict` | All eight reference rules | 0 |

To compare a different rule, change `trial` after `replay.py` to `weak` or `strict`, then regenerate the config and rerun the evaluation. Each record supplies `providerOutput`. The local [Python assertion](https://www.promptfoo.dev/docs/configuration/expected-outputs/python/) gives the rule only a project name and the parsed candidate, then compares its verdict to the saved label. A correct rejection **passes**. These synthetic examples exercise a grader. No model or API key participates, and the counts say nothing about model accuracy.

Only run code and configurations you have reviewed. The generated files contain the sample data. Keep them local. Use fictional inputs in any [discussion](https://huggingface.co/datasets/zackshizhenyi/decision-review-cases/discussions).

## 中文练习

队列已发送，打印完成状态为空。这时能告诉用户“打完了”吗？

把顶部的三个文件放在同一个目录，运行 `python3 replay.py trial --check`。第一次会列出两条错放记录，退出码为 1。一条明确没有完成，另一条没有收到确认。两条都不能证明打印成功。

只改 `replay.py` 的 `trial` 函数。保留发送检查，再要求完成字段严格等于布尔值真。重新运行后应显示 32 条样例、0 处不一致，退出码为 0。上面的折叠区有参考改法。

只装 Python 就能做完练习。已有 Promptfoo 的用户还可以按上方命令逐条看判定。成功拦下错误也算通过。这里回放的是合成数据，未调用模型。
