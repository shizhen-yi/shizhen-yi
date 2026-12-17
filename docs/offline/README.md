# Three browser tools you can save

Choose a file and use **Download raw file** on GitHub. Open the saved HTML file in a modern browser. No package installation, account or model is needed. On a restrictive browser you can select a result and copy it manually.

| Download | Try it | Result |
| --- | --- | --- |
| [Quote Check](quote-check.html) | Compare an original with an edited draft and optionally protect a quote. | The first changed character and a separate phrase check. |
| [Decision Memo](decision-memo.html) | Try the meeting example. The team mentioned a name but never agreed who owns the ticket. Edit the proposal or write your own. | A local Markdown draft with missing evidence marked unknown. |
| [Manual Review](manual-review.html) | Inspect two matching documents and a conflicting packing list. | A text record of a fictional decision. |

These files run without network access. The links to other tools, GitHub and the feedback form require a connection. Treat your clipboard and any downloaded notes as copies of your material. Use fictional or redacted examples when sharing feedback.

Rebuild the files from the repository root with `python3 tools/offline.py`. Verify them with `python3 tools/offline.py --check`. The source is in [Creator](../creator/en.html), [AI PM](../ai-pm/en.html) and [Manual Studio](../manual-studio/index.html). The exercise uses only the first decision of the full [Manual Studio editor](https://github.com/shizhen-yi/manual-studio). See [source notes](../../SOURCES.md) for provenance.

## 中文使用说明

点击上表的文件名，选择下载原始文件，在浏览器中打开。英文工具支持中英文输入。前两项可用自己的脱敏文字，第三项为固定的虚构案例。在 Decision Memo 里点 **Try the meeting example**，生成一份缺少责任人的评审记录。确认角色后再填入并重新生成。跳转其他网页和提交反馈需要联网。
