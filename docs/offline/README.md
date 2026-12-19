# Four browser tools you can save

Choose a file and use **Download raw file** on GitHub. Open the saved HTML file in a modern browser. No package installation, account or model is needed. On a restrictive browser you can select a result and copy it manually.

| Download | Try it | Result |
| --- | --- | --- |
| [Quote Check](quote-check.html) | Compare an original with an edited draft and optionally protect a quote. | The first change and a quote check. Preview a unique insertion and undo it. |
| [Decision Memo](decision-memo.html) | Try the meeting example. The team mentioned a name but never agreed who owns the ticket. Edit the proposal or write your own. | A local Markdown draft with missing evidence marked unknown. |
| [FrameLog](framelog.html) | In shot S02, choose Take B. Write a reason and open Handoff. | A read-only cut sheet. Contributor C replaces B in the credits. |
| [Manual Review](manual-review.html) | Inspect two matching documents and a conflicting packing list. | A text record of a fictional decision. |

In Quote Check, remove “his” from the sample. Confirm the highlighted insertion, then choose **Undo**. With your own text, paste an exact sentence from the original into **Must-keep quote**. A preview needs a single identifiable gap, exact spacing mode, and a browser with `Intl.Segmenter`. Without a safe match the draft stays unchanged. The tool cannot judge intent, context or attribution.

FrameLog starts in English. Select **中文** to switch languages. Keep the JSON backup private and download one before moving or renaming the file. Your browser may stop finding the original project at the new location. Send the selected media separately. [Tell us where the edit got stuck](https://shizhen-yi.github.io/shizhen-yi/feedback/?project=P16&lang=en) with a fictional example.

These files run without network access. The links to other tools, GitHub and the feedback form require a connection. Treat your clipboard and any downloaded notes as copies of your material. Use fictional or redacted examples when sharing feedback.

Rebuild the files from the repository root with `python3 tools/offline.py`. Verify them with `python3 tools/offline.py --check`. The source is in [Creator](../creator/en.html), [AI PM](../ai-pm/en.html), [FrameLog](../framelog/studio.html) and [Manual Studio](../manual-studio/index.html). The exercise uses only the first decision of the full [Manual Studio editor](https://github.com/shizhen-yi/manual-studio). See [source notes](../../SOURCES.md) for provenance.

## 中文使用说明

点击上表的文件名，选择下载原始文件，在浏览器中打开。英文工具支持中英文输入。Quote Check 和 Decision Memo 可输入脱敏文字，Manual Review 使用固定的虚构案例。帧笺默认显示英文，点顶部的“中文”即可切换。把桥面镜头换成 B 版，检查新交接单里的署名。移动文件前请先下载自用的 JSON 备份，视频素材需要另发。在 Decision Memo 里点 **Try the meeting example**，生成一份缺少责任人的评审记录。确认角色后再填入并重新生成。跳转其他网页和提交反馈需要联网。
