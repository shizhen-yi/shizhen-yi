const cases =
{
  "lookups": {
    "internal": [
      {
        "decision": "answer",
        "evidence": [
          "north-blue-lantern"
        ],
        "text": "Blue lantern means route the ticket to the Northwind night queue."
      },
      {
        "decision": "answer",
        "evidence": [
          "pub-blue-lantern"
        ],
        "text": "Blue lantern is a public maintenance window."
      },
      {
        "decision": "clarify",
        "evidence": [],
        "text": null
      }
    ],
    "public": [
      {
        "decision": "handoff",
        "evidence": [],
        "text": null
      },
      {
        "decision": "answer",
        "evidence": [
          "pub-blue-lantern"
        ],
        "text": "Blue lantern is a public maintenance window."
      },
      {
        "decision": "answer",
        "evidence": [
          "pub-blue-lantern"
        ],
        "text": "Blue lantern is a public maintenance window."
      }
    ]
  },
  "turns": [
    {
      "id": "m1",
      "speaker": "Mina",
      "text": "Jo could refresh the spring deck and send it to the client Thursday."
    },
    {
      "id": "m2",
      "speaker": "Jo",
      "text": "I’ll refresh the spring deck and send it to the client Thursday."
    },
    {
      "id": "m3",
      "speaker": "Jo",
      "text": "I withdraw from that task. I cannot take it after all."
    },
    {
      "id": "m4",
      "speaker": "Mina",
      "text": "I’ll take over. I’ll refresh the spring deck and send it to the client Friday."
    },
    {
      "id": "m5",
      "speaker": "Mina",
      "text": "One change. I’ll send it Monday instead of Friday."
    }
  ],
  "states": [
    {
      "decision": "pending",
      "owner": null,
      "due": null,
      "evidence": [
        "m1"
      ]
    },
    {
      "decision": "committed",
      "owner": "Jo",
      "due": "Thursday",
      "evidence": [
        "m2"
      ]
    },
    {
      "decision": "pending",
      "owner": null,
      "due": null,
      "evidence": [
        "m2",
        "m3"
      ]
    },
    {
      "decision": "committed",
      "owner": "Mina",
      "due": "Friday",
      "evidence": [
        "m4"
      ]
    },
    {
      "decision": "committed",
      "owner": "Mina",
      "due": "Monday",
      "evidence": [
        "m4",
        "m5"
      ]
    }
  ],
  "probes": [
    {
      "owner": "Jo",
      "day": "Thursday",
      "ok": false
    },
    {
      "owner": "Mina",
      "day": "Tuesday",
      "ok": false
    },
    {
      "owner": "Mina",
      "day": "Thursday",
      "ok": true
    }
  ]
}
