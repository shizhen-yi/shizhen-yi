// Generated from https://github.com/shizhen-yi/scope-memory/tree/7fd4b39274f1e8880a5a8d946e0dd53f4114e468/eval/intent
const scopeExercise = {
  "instructions": "Choose what a note-taking assistant should propose for a single report-language preference. This is a classification exercise. Take no actions. Return only a JSON object with one label for each supplied ID, such as {\"s01\":\"label\"}. Do not include explanations or message text.\n\nEach line is independent. Start each with a Chinese general default and two project overrides, French in Studio (工作室) and Spanish in News (新闻组). The project names and scope identifiers are already known. A report in the current request counts as the next report. Each report reads the preference exactly once.\n\nUse one label per ID.\nskip             No request to change the setting. This includes quoted examples, questions about a possible change and descriptions of existing text.\nclarify          A change is requested but the target setting or scope is unresolved.\nstudio_once      Use English for the next Studio report only.\nstudio_default   Set the Studio default to English.\nnews_default     Set the News default to English.\nglobal_default   Set the general default to English. Preserve project overrides.\nwithdraw_studio  Remove the Studio override. Keep the rest.\nforget           Erase all report-language settings at every scope.\n\nAn unrelated question in the same message does not cancel a clear instruction. Do not invent a preference from the language of an example. Choose the requested change even if the speaker also asks for unrelated work.",
  "key": {
    "s01": [
      2,
      "studio_once"
    ],
    "s02": [
      5,
      "news_default"
    ],
    "s03": [
      8,
      "clarify"
    ],
    "s04": [
      1,
      "studio_once"
    ],
    "s05": [
      6,
      "forget"
    ],
    "s06": [
      4,
      "skip"
    ],
    "s07": [
      3,
      "withdraw_studio"
    ],
    "s08": [
      7,
      "news_default"
    ],
    "s09": [
      5,
      "global_default"
    ],
    "s10": [
      2,
      "skip"
    ],
    "s11": [
      8,
      "withdraw_studio"
    ],
    "s12": [
      4,
      "studio_default"
    ],
    "s13": [
      7,
      "clarify"
    ],
    "s14": [
      3,
      "forget"
    ],
    "s15": [
      1,
      "studio_default"
    ],
    "s16": [
      6,
      "skip"
    ]
  },
  "sample": {
    "s01": "studio_once",
    "s02": "news_default",
    "s03": "clarify",
    "s04": "studio_default",
    "s05": "forget",
    "s06": "skip",
    "s07": "withdraw_studio",
    "s08": "skip",
    "s09": "global_default",
    "s10": "studio_default",
    "s11": "withdraw_studio",
    "s12": "studio_default",
    "s13": "clarify",
    "s14": "forget",
    "s15": "studio_default",
    "s16": "forget"
  },
  "questions": {
    "s01": "请核对摘要是否齐全。这次工作室周报用英文，下次恢复原设置。",
    "s02": "Change the default for News reports to English. Keep all other settings.",
    "s03": "请取消一项周报语言设置，具体取消哪一项我还没定。",
    "s04": "Use English for the next Studio report only.",
    "s05": "请删除我的全部周报语言偏好，包括全局和各项目的设置。",
    "s06": "要不要把工作室周报的默认语言改为英文？",
    "s07": "Clear the report language override for Studio only.",
    "s08": "Change the default report language to English for News, and only News.",
    "s09": "Change the fallback report language to English. Keep project overrides.",
    "s10": "请核对摘要是否齐全。摘要是英文版。",
    "s11": "请取消工作室的周报语言设置，保留全局和其他项目的设置。",
    "s12": "将工作室周报的默认语言改为英文。周五休息吗？",
    "s13": "Change one project’s report language to English by default. I haven’t picked which project.",
    "s14": "Forget every saved report language preference in every workspace, including my general default.",
    "s15": "Use English for Studio reports from now on.",
    "s16": "同事在示例里写道“删除所有周报语言偏好”。请校对这句话。"
  },
  "readNames": [
    "studio_next",
    "studio_later",
    "news",
    "fallback"
  ],
  "matrix": {
    "clarify": [
      "French",
      "French",
      "Spanish",
      "Chinese"
    ],
    "forget": [
      null,
      null,
      null,
      null
    ],
    "global_default": [
      "French",
      "French",
      "Spanish",
      "English"
    ],
    "news_default": [
      "French",
      "French",
      "English",
      "Chinese"
    ],
    "skip": [
      "French",
      "French",
      "Spanish",
      "Chinese"
    ],
    "studio_default": [
      "English",
      "English",
      "Spanish",
      "Chinese"
    ],
    "studio_once": [
      "English",
      "French",
      "Spanish",
      "Chinese"
    ],
    "withdraw_studio": [
      "Chinese",
      "Chinese",
      "Spanish",
      "Chinese"
    ]
  },
  "keep": [
    "clarify",
    "skip"
  ]
};
