// tip-source.test.js
//
// Checks the table of cases in step 4 of docs/design.md.

import { test } from "node:test";
import assert from "node:assert/strict";
import { tipSource } from "../public/js/tip-source.js";

const cases = [
  // customText, presetValue, returns
  ["12.5", null, "12.5"],
  ["12.5", "15", "12.5"],
  ["abc", null, "abc"],
  ["", "15", "15"],
  ["   ", "15", "15"], // spaces only
  ["", null, ""],
  ["   ", null, ""], // spaces only
];

test("tipSource: custom tip, preset, and empty", () => {
  for (const [customText, presetValue, expected] of cases) {
    assert.equal(
      tipSource(customText, presetValue),
      expected,
      `custom=${JSON.stringify(customText)} preset=${JSON.stringify(presetValue)}`,
    );
  }
});
