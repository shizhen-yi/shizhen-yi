import assert from "node:assert/strict";
import test from "node:test";
import { exercises } from "../review.mjs";

for (const {title, good, trap, extra, weak, check} of exercises) {
  test(title, () => {
    for (const value of [null, {}, [], 1, true, "", [null], [4, "A"], { nested: good }, trap, extra]) {
      const before = structuredClone(value);
      assert.equal(check(value), false);
      assert.equal(typeof weak(value), "boolean");
      assert.deepEqual(value, before);
    }
    assert.equal(check(good), true);
    assert.equal(weak(good), true);
    assert.equal(weak(trap), true);
  });
}

test("missing source claims cannot agree by omission", () => {
  for (const value of [null, "", "Sold separately.", true]) {
    assert.equal(exercises[0].check({ draft: value, spec: value, packingList: value }), false);
  }
});

test("keep both valid year pairs and reject a list used as a key", () => {
  assert.equal(exercises[1].check({ id: "E4", year: 1886 }), true);
  assert.equal(exercises[1].check({ id: ["E3"], year: 1884 }), false);
});

test("every approval and receipt flag must be the boolean true", () => {
  for (const {good, check} of [exercises[5], exercises[7]]) {
    for (const key of Object.keys(good)) {
      for (const value of [1, "true", null, {}, []]) {
        assert.equal(check({ ...good, [key]: value }), false);
      }
    }
  }
});
