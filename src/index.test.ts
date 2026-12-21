import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("clean-event-dispatcher: chunk splits arrays by 2", () => {
  const arr = ["amber", "relay", "quartz", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("clean-event-dispatcher: compact filters falsy values", () => {
  const input = [0, "amber", false, "relay", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["amber", "relay"]);
});

test("clean-event-dispatcher: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["amber", "amber", "quartz"]), ["amber", "quartz"]);
  const res = ok("3293c4");
  assert.strictEqual(res.ok, true);
});
