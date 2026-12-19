// Saved output from claim-match --review-copy examples/capacity.json
const capacityExample = {
  "value": "450",
  "decision": "ready",
  "items": [
    {
      "lang": "en",
      "text": "Travel cup, 450 L",
      "result": "manual_review"
    },
    {
      "lang": "en",
      "text": "Travel cup, −450 ml",
      "result": "manual_review"
    },
    {
      "lang": "en",
      "text": "Travel cup, 450 mL",
      "result": "surface_match"
    },
    {
      "lang": "zh",
      "text": "随行杯，容量450 升",
      "result": "manual_review"
    },
    {
      "lang": "zh",
      "text": "随行杯，容量−450毫升",
      "result": "manual_review"
    },
    {
      "lang": "zh",
      "text": "随行杯，容量450毫升",
      "result": "surface_match"
    }
  ]
};
