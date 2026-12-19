const memorySteps =
{
  "once": [
    {
      "events": [
        {
          "id": 1,
          "op": "set",
          "key": "report_language",
          "scope": [],
          "value": "Chinese"
        },
        {
          "id": 2,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 3,
          "op": "once",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "English"
        },
        {
          "id": 4,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "English",
        "evidence": [
          3
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 5,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 6,
          "op": "read",
          "key": "report_language",
          "scope": [
            "news"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 7,
          "op": "set",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "English"
        },
        {
          "id": 8,
          "op": "conflict",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "Spanish"
        },
        {
          "id": 9,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio",
            "digest"
          ]
        }
      ],
      "result": {
        "decision": "clarify",
        "value": null,
        "evidence": [
          7,
          8
        ]
      },
      "active": [
        1,
        7,
        8
      ]
    },
    {
      "events": [
        {
          "id": 10,
          "op": "withdraw",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        },
        {
          "id": 11,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 12,
          "op": "forget",
          "key": "report_language"
        },
        {
          "id": 13,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "ask",
        "value": null,
        "evidence": []
      },
      "active": []
    }
  ],
  "set": [
    {
      "events": [
        {
          "id": 1,
          "op": "set",
          "key": "report_language",
          "scope": [],
          "value": "Chinese"
        },
        {
          "id": 2,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 3,
          "op": "set",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "English"
        },
        {
          "id": 4,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "English",
        "evidence": [
          3
        ]
      },
      "active": [
        1,
        3
      ]
    },
    {
      "events": [
        {
          "id": 5,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "English",
        "evidence": [
          3
        ]
      },
      "active": [
        1,
        3
      ]
    },
    {
      "events": [
        {
          "id": 6,
          "op": "read",
          "key": "report_language",
          "scope": [
            "news"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1,
        3
      ]
    },
    {
      "events": [
        {
          "id": 7,
          "op": "set",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "English"
        },
        {
          "id": 8,
          "op": "conflict",
          "key": "report_language",
          "scope": [
            "studio"
          ],
          "value": "Spanish"
        },
        {
          "id": 9,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio",
            "digest"
          ]
        }
      ],
      "result": {
        "decision": "clarify",
        "value": null,
        "evidence": [
          7,
          8
        ]
      },
      "active": [
        1,
        7,
        8
      ]
    },
    {
      "events": [
        {
          "id": 10,
          "op": "withdraw",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        },
        {
          "id": 11,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "use",
        "value": "Chinese",
        "evidence": [
          1
        ]
      },
      "active": [
        1
      ]
    },
    {
      "events": [
        {
          "id": 12,
          "op": "forget",
          "key": "report_language"
        },
        {
          "id": 13,
          "op": "read",
          "key": "report_language",
          "scope": [
            "studio"
          ]
        }
      ],
      "result": {
        "decision": "ask",
        "value": null,
        "evidence": []
      },
      "active": []
    }
  ]
}
