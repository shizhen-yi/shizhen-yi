const samples = {
  "restore-drill": {
    "demo": {
      "input": {
        "workspace": "workspace-gap",
        "manifest": "inventory.json",
        "entrypoints": [
          {
            "name": "export",
            "path": "project/export.json",
            "requires": [
              "project/export.json",
              "project/assets/cover.txt"
            ]
          }
        ],
        "rebuildable": [
          "project/assets/cover.txt"
        ]
      },
      "result": {
        "decision": "repair",
        "manifest": {
          "checked": 2,
          "restored": 2,
          "missing": [],
          "mismatched": []
        },
        "dependencies": {
          "missing": [
            "export:project/assets/cover.txt"
          ]
        },
        "entrypoints": {
          "missing": [
            "project/assets/cover.txt"
          ]
        },
        "conflicts": [],
        "rebuildable": [
          "project/assets/cover.txt"
        ],
        "runnable": []
      }
    },
    "ready": {
      "input": {
        "workspace": "workspace",
        "manifest": "ready-inventory.json",
        "entrypoints": [
          {
            "name": "export",
            "path": "project/export.json",
            "requires": [
              "project/export.json",
              "project/assets/cover.txt"
            ]
          }
        ],
        "rebuildable": []
      },
      "result": {
        "decision": "ready",
        "manifest": {
          "checked": 3,
          "restored": 3,
          "missing": [],
          "mismatched": []
        },
        "dependencies": {
          "missing": []
        },
        "entrypoints": {
          "missing": []
        },
        "conflicts": [],
        "rebuildable": [],
        "runnable": [
          "export"
        ]
      }
    },
    "other": {
      "input": {
        "workspace": "workspace",
        "manifest": "other-inventory.json",
        "entrypoints": [
          {
            "name": "export",
            "path": "project/export.json",
            "requires": [
              "project/export.json",
              "project/assets/cover.txt"
            ]
          }
        ],
        "rebuildable": []
      },
      "result": {
        "decision": "blocked",
        "manifest": {
          "checked": 3,
          "restored": 3,
          "missing": [],
          "mismatched": []
        },
        "dependencies": {
          "missing": []
        },
        "entrypoints": {
          "missing": []
        },
        "conflicts": [
          "project/export.json"
        ],
        "rebuildable": [],
        "runnable": []
      }
    }
  },
  "claim-match": {
    "demo": {
      "input": {
        "products": [
          {
            "sku": "TRAVEL-450",
            "attributes": {
              "capacity_ml": "450",
              "lid": "included",
              "accessory": "straw",
              "material": "steel"
            }
          },
          {
            "sku": "TRAVEL-450-OPEN",
            "attributes": {
              "capacity_ml": "450",
              "lid": "none",
              "accessory": "none",
              "material": "steel"
            }
          }
        ],
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450-OPEN",
            "field": "lid",
            "value": "included",
            "text": "Lid included.",
            "lang": "en"
          },
          {
            "id": "c2",
            "sku": "TRAVEL-450-OPEN",
            "field": "capacity_ml",
            "value": "450",
            "text": "450 ml travel cup.",
            "lang": "en"
          }
        ],
        "images": [
          {
            "id": "img-open",
            "sku": "TRAVEL-450-OPEN",
            "visible": [
              "open cup"
            ],
            "packaging": [
              "cup"
            ]
          }
        ]
      },
      "result": {
        "decision": "reject",
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450-OPEN",
            "field": "lid",
            "claimed": "included",
            "recorded": "none",
            "status": "contradicted",
            "evidence": [
              "sku:TRAVEL-450-OPEN"
            ],
            "reason": "value differs from SKU source"
          },
          {
            "id": "c2",
            "sku": "TRAVEL-450-OPEN",
            "field": "capacity_ml",
            "claimed": "450",
            "recorded": "450",
            "status": "supported",
            "evidence": [
              "sku:TRAVEL-450-OPEN"
            ],
            "reason": "exact SKU match"
          }
        ]
      }
    },
    "ready": {
      "input": {
        "products": [
          {
            "sku": "TRAVEL-450",
            "attributes": {
              "capacity_ml": "450",
              "lid": "included",
              "accessory": "straw",
              "material": "steel"
            }
          }
        ],
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450",
            "field": "capacity_ml",
            "value": "450",
            "text": "450 ml travel cup.",
            "lang": "en"
          },
          {
            "id": "c2",
            "sku": "TRAVEL-450",
            "field": "accessory",
            "value": "straw",
            "text": "画面可见吸管。",
            "lang": "zh"
          }
        ],
        "images": [
          {
            "id": "img-closed",
            "sku": "TRAVEL-450",
            "visible": [
              "closed cup",
              "straw"
            ],
            "packaging": [
              "straw"
            ]
          }
        ]
      },
      "result": {
        "decision": "ready",
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450",
            "field": "capacity_ml",
            "claimed": "450",
            "recorded": "450",
            "status": "supported",
            "evidence": [
              "sku:TRAVEL-450"
            ],
            "reason": "exact SKU match"
          },
          {
            "id": "c2",
            "sku": "TRAVEL-450",
            "field": "accessory",
            "claimed": "straw",
            "recorded": "straw",
            "status": "supported",
            "evidence": [
              "sku:TRAVEL-450",
              "img-closed"
            ],
            "reason": "exact SKU and visible annotation match"
          }
        ]
      }
    },
    "other": {
      "input": {
        "products": [
          {
            "sku": "TRAVEL-450",
            "attributes": {
              "capacity_ml": "450",
              "lid": "included",
              "accessory": "straw",
              "material": "steel"
            }
          }
        ],
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450",
            "field": "color",
            "value": "blue",
            "text": "蓝色杯子。",
            "lang": "zh"
          }
        ],
        "images": [
          {
            "id": "img-closed",
            "sku": "TRAVEL-450",
            "visible": [
              "closed cup"
            ],
            "packaging": []
          }
        ]
      },
      "result": {
        "decision": "review",
        "claims": [
          {
            "id": "c1",
            "sku": "TRAVEL-450",
            "field": "color",
            "claimed": "blue",
            "recorded": null,
            "status": "unverified",
            "evidence": [],
            "reason": "SKU has no source field"
          }
        ]
      }
    }
  },
  "cut-credits": {
    "demo": {
      "input": {
        "assets": [
          {
            "id": "music_a",
            "label": "River music",
            "source": "studio score",
            "credit": "River Score / L. Chen",
            "reviewed": true
          },
          {
            "id": "bridge_old",
            "label": "Old bridge",
            "source": "synthetic frame",
            "credit": "Synthetic frame",
            "reviewed": true
          },
          {
            "id": "bridge_new",
            "label": "New bridge",
            "source": "source pending",
            "credit": "credit pending",
            "reviewed": false
          }
        ],
        "shots": [
          {
            "id": "s01",
            "title": "Bridge arrival",
            "versions": [
              {
                "id": "s01_a",
                "file": "s01-a.mp4",
                "assets": [
                  "bridge_old",
                  "music_a"
                ],
                "revision": 1
              },
              {
                "id": "s01_b",
                "file": "s01-b.mp4",
                "assets": [
                  "bridge_new"
                ],
                "revision": 2
              }
            ]
          },
          {
            "id": "s02",
            "title": "Water closeup",
            "versions": [
              {
                "id": "s02_a",
                "file": "s02-a.mp4",
                "assets": [
                  "music_a"
                ],
                "revision": 1
              }
            ]
          }
        ],
        "selected": {
          "s01": "s01_b",
          "s02": "s02_a"
        },
        "baseline": {
          "s01": "s01_a",
          "s02": "s02_a"
        }
      },
      "result": {
        "decision": "review_required",
        "selected": [
          {
            "shot": "s01",
            "version": "s01_b",
            "file": "s01-b.mp4",
            "assets": [
              "bridge_new"
            ]
          },
          {
            "shot": "s02",
            "version": "s02_a",
            "file": "s02-a.mp4",
            "assets": [
              "music_a"
            ]
          }
        ],
        "changed_shots": [
          {
            "shot": "s01",
            "from": "s01_a",
            "to": "s01_b"
          }
        ],
        "active_assets": [
          "bridge_new",
          "music_a"
        ],
        "unreviewed_assets": [
          "bridge_new"
        ],
        "credits": [
          {
            "source": "source pending",
            "credit": "credit pending",
            "assets": [
              "bridge_new"
            ]
          },
          {
            "source": "studio score",
            "credit": "River Score / L. Chen",
            "assets": [
              "music_a"
            ]
          }
        ],
        "credit_delta": {
          "added": [
            {
              "source": "source pending",
              "credit": "credit pending"
            }
          ],
          "removed": [
            {
              "source": "synthetic frame",
              "credit": "Synthetic frame"
            }
          ],
          "retained": [
            {
              "source": "studio score",
              "credit": "River Score / L. Chen"
            }
          ]
        }
      }
    },
    "ready": {
      "input": {
        "assets": [
          {
            "id": "a",
            "label": "Self-made frame",
            "source": "self-made",
            "credit": "No external credit",
            "reviewed": true
          }
        ],
        "shots": [
          {
            "id": "s",
            "title": "Opening",
            "versions": [
              {
                "id": "v",
                "file": "opening-v2.mp4",
                "assets": [
                  "a"
                ],
                "revision": 2
              }
            ]
          }
        ],
        "selected": {
          "s": "v"
        },
        "baseline": {
          "s": "v"
        }
      },
      "result": {
        "decision": "ready",
        "selected": [
          {
            "shot": "s",
            "version": "v",
            "file": "opening-v2.mp4",
            "assets": [
              "a"
            ]
          }
        ],
        "changed_shots": [],
        "active_assets": [
          "a"
        ],
        "unreviewed_assets": [],
        "credits": [
          {
            "source": "self-made",
            "credit": "No external credit",
            "assets": [
              "a"
            ]
          }
        ],
        "credit_delta": {
          "added": [],
          "removed": [],
          "retained": [
            {
              "source": "self-made",
              "credit": "No external credit"
            }
          ]
        }
      }
    },
    "other": {
      "input": {
        "assets": [
          {
            "id": "music_a",
            "label": "River music",
            "source": "studio score",
            "credit": "River Score / L. Chen",
            "reviewed": true
          },
          {
            "id": "bridge_old",
            "label": "Old bridge",
            "source": "synthetic frame",
            "credit": "Synthetic frame",
            "reviewed": true
          },
          {
            "id": "bridge_new",
            "label": "New bridge",
            "source": "studio stills",
            "credit": "Bridge study / Studio Echo",
            "reviewed": true
          }
        ],
        "shots": [
          {
            "id": "s01",
            "title": "Bridge arrival",
            "versions": [
              {
                "id": "s01_a",
                "file": "s01-a.mp4",
                "assets": [
                  "bridge_old",
                  "music_a"
                ],
                "revision": 1
              },
              {
                "id": "s01_b",
                "file": "s01-b.mp4",
                "assets": [
                  "bridge_new"
                ],
                "revision": 2
              }
            ]
          },
          {
            "id": "s02",
            "title": "Water closeup",
            "versions": [
              {
                "id": "s02_a",
                "file": "s02-a.mp4",
                "assets": [
                  "music_a"
                ],
                "revision": 1
              }
            ]
          }
        ],
        "selected": {
          "s01": "s01_b",
          "s02": "s02_a"
        },
        "baseline": {
          "s01": "s01_a",
          "s02": "s02_a"
        }
      },
      "result": {
        "decision": "changes_detected",
        "selected": [
          {
            "shot": "s01",
            "version": "s01_b",
            "file": "s01-b.mp4",
            "assets": [
              "bridge_new"
            ]
          },
          {
            "shot": "s02",
            "version": "s02_a",
            "file": "s02-a.mp4",
            "assets": [
              "music_a"
            ]
          }
        ],
        "changed_shots": [
          {
            "shot": "s01",
            "from": "s01_a",
            "to": "s01_b"
          }
        ],
        "active_assets": [
          "bridge_new",
          "music_a"
        ],
        "unreviewed_assets": [],
        "credits": [
          {
            "source": "studio score",
            "credit": "River Score / L. Chen",
            "assets": [
              "music_a"
            ]
          },
          {
            "source": "studio stills",
            "credit": "Bridge study / Studio Echo",
            "assets": [
              "bridge_new"
            ]
          }
        ],
        "credit_delta": {
          "added": [
            {
              "source": "studio stills",
              "credit": "Bridge study / Studio Echo"
            }
          ],
          "removed": [
            {
              "source": "synthetic frame",
              "credit": "Synthetic frame"
            }
          ],
          "retained": [
            {
              "source": "studio score",
              "credit": "River Score / L. Chen"
            }
          ]
        }
      }
    }
  },
  "idea-gate": {
    "demo": {
      "input": {
        "idea": "schedule summary studio",
        "gate": {
          "min_samples": 3,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "observations": [
          {
            "id": 1,
            "person": "p1",
            "interest": "high",
            "behavior": "used",
            "cost": 4,
            "evidence": [
              "opened summary"
            ]
          },
          {
            "id": 2,
            "person": "p2",
            "interest": "high",
            "behavior": "not_used",
            "cost": 5,
            "evidence": [
              "said no"
            ]
          },
          {
            "id": 3,
            "person": "p3",
            "interest": "high",
            "behavior": "not_used",
            "cost": 4,
            "evidence": [
              "asked for export"
            ]
          },
          {
            "id": 4,
            "person": "p1",
            "interest": "high",
            "behavior": "not_used",
            "cost": 4,
            "evidence": [
              "did not return"
            ]
          }
        ]
      },
      "result": {
        "decision": "stop",
        "recommendation": "behavior rate is below the precommitted gate",
        "metrics": {
          "people": 3,
          "high_interest": 3,
          "decided": 3,
          "used": 0,
          "not_used": 3,
          "unclear": 0,
          "success_rate": 0.0,
          "unclear_rate": 0.0,
          "cost": 13,
          "min_samples": 3,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "evidence": [
          2,
          3,
          4
        ],
        "superseded": [
          1
        ]
      }
    },
    "ready": {
      "input": {
        "idea": "schedule summary studio",
        "gate": {
          "min_samples": 3,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "observations": [
          {
            "id": 1,
            "person": "p1",
            "interest": "high",
            "behavior": "used",
            "cost": 4,
            "evidence": [
              "returned twice"
            ]
          },
          {
            "id": 2,
            "person": "p2",
            "interest": "low",
            "behavior": "used",
            "cost": 3,
            "evidence": [
              "used export"
            ]
          },
          {
            "id": 3,
            "person": "p3",
            "interest": "high",
            "behavior": "used",
            "cost": 5,
            "evidence": [
              "paid trial"
            ]
          },
          {
            "id": 4,
            "person": "p4",
            "interest": "unclear",
            "behavior": "unclear",
            "cost": 2,
            "evidence": [
              "no response"
            ]
          }
        ]
      },
      "result": {
        "decision": "pilot",
        "recommendation": "behavior rate meets the precommitted gate",
        "metrics": {
          "people": 4,
          "high_interest": 2,
          "decided": 3,
          "used": 3,
          "not_used": 0,
          "unclear": 1,
          "success_rate": 1.0,
          "unclear_rate": 0.25,
          "cost": 14,
          "min_samples": 3,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "evidence": [
          1,
          2,
          3,
          4
        ],
        "superseded": []
      }
    },
    "other": {
      "input": {
        "idea": "schedule summary studio",
        "gate": {
          "min_samples": 4,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "observations": [
          {
            "id": 1,
            "person": "p1",
            "interest": "high",
            "behavior": "used",
            "cost": 4,
            "evidence": [
              "clicked"
            ]
          },
          {
            "id": 2,
            "person": "p2",
            "interest": "high",
            "behavior": "unclear",
            "cost": 3,
            "evidence": [
              "asked later"
            ]
          },
          {
            "id": 3,
            "person": "p3",
            "interest": "unclear",
            "behavior": "unclear",
            "cost": 3,
            "evidence": [
              "no reply"
            ]
          }
        ]
      },
      "result": {
        "decision": "unclear",
        "recommendation": "sample is too small or too uncertain",
        "metrics": {
          "people": 3,
          "high_interest": 2,
          "decided": 1,
          "used": 1,
          "not_used": 0,
          "unclear": 2,
          "success_rate": 1.0,
          "unclear_rate": 0.6666666666666666,
          "cost": 10,
          "min_samples": 4,
          "min_success_rate": 0.6,
          "max_cost": 30,
          "max_unclear": 0.25
        },
        "evidence": [
          1,
          2,
          3
        ],
        "superseded": []
      }
    }
  },
  "signal-panel": {
    "demo": {
      "input": {
        "timeout_ms": 1000,
        "slots": [
          {
            "id": "AG00",
            "label": "Agent AG00"
          },
          {
            "id": "AG01",
            "label": "Agent AG01"
          },
          {
            "id": "AG02",
            "label": "Agent AG02"
          },
          {
            "id": "AG03",
            "label": "Agent AG03"
          },
          {
            "id": "AG04",
            "label": "Agent AG04"
          },
          {
            "id": "AG05",
            "label": "Agent AG05"
          }
        ],
        "events": [
          {
            "seq": 1,
            "kind": "heartbeat",
            "slot": "AG00",
            "at": 0
          },
          {
            "seq": 2,
            "kind": "press_start",
            "slot": "AG00",
            "at": 100,
            "press_id": "hold-1",
            "expires_at": 2000
          },
          {
            "seq": 3,
            "kind": "heartbeat_timeout",
            "slot": "AG00",
            "at": 1000
          },
          {
            "seq": 4,
            "kind": "reconnect",
            "slot": "AG00",
            "at": 1100
          },
          {
            "seq": 5,
            "kind": "touch_read",
            "slot": "AG01",
            "at": 1200,
            "ok": false
          },
          {
            "seq": 6,
            "kind": "redraw",
            "slot": "AG00",
            "at": 1300
          },
          {
            "seq": 7,
            "kind": "confirm",
            "slot": "AG00",
            "at": 1400,
            "press_id": "hold-1"
          }
        ]
      },
      "result": {
        "decision": "recovery_required",
        "events": [
          {
            "seq": 1,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG00",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 2,
            "at": 100,
            "kind": "press_start",
            "slot": "AG00",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": true,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 3,
            "at": 1000,
            "kind": "heartbeat_timeout",
            "slot": "AG00",
            "accepted": true,
            "reason": "heartbeat timeout; slot marked offline",
            "snapshot": {
              "AG00": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 4,
            "at": 1100,
            "kind": "reconnect",
            "slot": "AG00",
            "accepted": true,
            "reason": "connection restored, no automatic resend",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 5,
            "at": 1200,
            "kind": "touch_read",
            "slot": "AG01",
            "accepted": true,
            "reason": "touch read failed; held action canceled",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": false,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 6,
            "at": 1300,
            "kind": "redraw",
            "slot": "AG00",
            "accepted": true,
            "reason": "state redrawn from replayed evidence",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 1
              },
              "AG01": {
                "online": false,
                "touch_ok": false,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 7,
            "at": 1400,
            "kind": "confirm",
            "slot": "AG00",
            "accepted": false,
            "reason": "confirmation rejected: no matching active action",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 1
              },
              "AG01": {
                "online": false,
                "touch_ok": false,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          }
        ],
        "final": {
          "AG00": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 1
          },
          "AG01": {
            "online": false,
            "touch_ok": false,
            "held": false,
            "redraws": 0
          },
          "AG02": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG03": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG04": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG05": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          }
        },
        "evidence": {
          "issues": [
            {
              "slot": "AG00",
              "type": "heartbeat_timeout",
              "at": 1000
            },
            {
              "slot": "AG00",
              "type": "reconnect",
              "at": 1100
            },
            {
              "slot": "AG01",
              "type": "touch_read_failed",
              "at": 1200
            }
          ],
          "expired_confirmations": [],
          "rejected_operation": true,
          "no_auto_resend": true,
          "simulated_only": true,
          "hardware_connected": false
        }
      }
    },
    "ready": {
      "input": {
        "timeout_ms": 1000,
        "slots": [
          {
            "id": "AG00",
            "label": "Agent AG00"
          },
          {
            "id": "AG01",
            "label": "Agent AG01"
          },
          {
            "id": "AG02",
            "label": "Agent AG02"
          },
          {
            "id": "AG03",
            "label": "Agent AG03"
          },
          {
            "id": "AG04",
            "label": "Agent AG04"
          },
          {
            "id": "AG05",
            "label": "Agent AG05"
          }
        ],
        "events": [
          {
            "seq": 1,
            "kind": "heartbeat",
            "slot": "AG00",
            "at": 0
          },
          {
            "seq": 2,
            "kind": "heartbeat",
            "slot": "AG01",
            "at": 0
          },
          {
            "seq": 3,
            "kind": "heartbeat",
            "slot": "AG02",
            "at": 0
          },
          {
            "seq": 4,
            "kind": "heartbeat",
            "slot": "AG03",
            "at": 0
          },
          {
            "seq": 5,
            "kind": "heartbeat",
            "slot": "AG04",
            "at": 0
          },
          {
            "seq": 6,
            "kind": "heartbeat",
            "slot": "AG05",
            "at": 0
          },
          {
            "seq": 7,
            "kind": "redraw",
            "slot": "AG00",
            "at": 100
          },
          {
            "seq": 8,
            "kind": "press_start",
            "slot": "AG00",
            "at": 200,
            "press_id": "ready-hold",
            "expires_at": 1000
          },
          {
            "seq": 9,
            "kind": "confirm",
            "slot": "AG00",
            "at": 300,
            "press_id": "ready-hold"
          }
        ]
      },
      "result": {
        "decision": "ready",
        "events": [
          {
            "seq": 1,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG00",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 2,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG01",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 3,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG02",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 4,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG03",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 5,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG04",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 6,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG05",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 7,
            "at": 100,
            "kind": "redraw",
            "slot": "AG00",
            "accepted": true,
            "reason": "state redrawn from replayed evidence",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 1
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 8,
            "at": 200,
            "kind": "press_start",
            "slot": "AG00",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": true,
                "redraws": 1
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 9,
            "at": 300,
            "kind": "confirm",
            "slot": "AG00",
            "accepted": true,
            "reason": "confirmation accepted in simulation",
            "snapshot": {
              "AG00": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 1
              },
              "AG01": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          }
        ],
        "final": {
          "AG00": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 1
          },
          "AG01": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG02": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG03": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG04": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG05": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          }
        },
        "evidence": {
          "issues": [],
          "expired_confirmations": [],
          "rejected_operation": false,
          "no_auto_resend": true,
          "simulated_only": true,
          "hardware_connected": false
        }
      }
    },
    "other": {
      "input": {
        "timeout_ms": 1000,
        "slots": [
          {
            "id": "AG00",
            "label": "Agent AG00"
          },
          {
            "id": "AG01",
            "label": "Agent AG01"
          },
          {
            "id": "AG02",
            "label": "Agent AG02"
          },
          {
            "id": "AG03",
            "label": "Agent AG03"
          },
          {
            "id": "AG04",
            "label": "Agent AG04"
          },
          {
            "id": "AG05",
            "label": "Agent AG05"
          }
        ],
        "events": [
          {
            "seq": 1,
            "kind": "heartbeat",
            "slot": "AG02",
            "at": 0
          },
          {
            "seq": 2,
            "kind": "press_start",
            "slot": "AG02",
            "at": 100,
            "press_id": "hold-2",
            "expires_at": 200
          },
          {
            "seq": 3,
            "kind": "confirm",
            "slot": "AG02",
            "at": 201,
            "press_id": "hold-2"
          }
        ]
      },
      "result": {
        "decision": "confirmation_expired",
        "events": [
          {
            "seq": 1,
            "at": 0,
            "kind": "heartbeat",
            "slot": "AG02",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 2,
            "at": 100,
            "kind": "press_start",
            "slot": "AG02",
            "accepted": true,
            "reason": "",
            "snapshot": {
              "AG00": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": true,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          },
          {
            "seq": 3,
            "at": 201,
            "kind": "confirm",
            "slot": "AG02",
            "accepted": false,
            "reason": "confirmation rejected: action expired; not resent",
            "snapshot": {
              "AG00": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG01": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG02": {
                "online": true,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG03": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG04": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              },
              "AG05": {
                "online": false,
                "touch_ok": true,
                "held": false,
                "redraws": 0
              }
            }
          }
        ],
        "final": {
          "AG00": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG01": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG02": {
            "online": true,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG03": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG04": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          },
          "AG05": {
            "online": false,
            "touch_ok": true,
            "held": false,
            "redraws": 0
          }
        },
        "evidence": {
          "issues": [],
          "expired_confirmations": [
            {
              "slot": "AG02",
              "press_id": "hold-2",
              "at": 201
            }
          ],
          "rejected_operation": true,
          "no_auto_resend": true,
          "simulated_only": true,
          "hardware_connected": false
        }
      }
    }
  }
};
