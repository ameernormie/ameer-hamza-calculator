// parse.test.js
//
// Checks every value listed under S-6 in docs/user-stories.md, for all three
// fields, with the outcome given there. Also checks empty text, a text of
// spaces only, and a valid value wrapped in a tab and a non-breaking space.

import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBill, parseTip, parsePeople } from "../public/js/parse.js";

const NBSP = " ";
const FORTY_NINES = "9".repeat(40);

// Each case: the text typed, and the expected result.
const ok = (value) => ({ status: "ok", value });
const empty = { status: "empty" };
const format = { status: "error", kind: "format" };
const range = { status: "error", kind: "range" };

// ---- Bill (S-6) ------------------------------------------------------------
const billCases = [
  // no message => a valid value
  ["45", ok(4500)],
  [" 45 ", ok(4500)], // 45 with a space before and after
  ["007", ok(700)],
  ["0.01", ok(1)],
  ["999999.99", ok(99999999)],
  // format message
  ["10.999", format],
  [".5", format],
  ["5.", format],
  ["12,50", format],
  ["1,234.50", format],
  ["$45", format],
  ["1e3", format],
  ["-5", format],
  ["abc", format],
  ["4 5", format], // a 4, a space and a 5
  // range message
  ["0", range],
  ["000", range],
  ["0.00", range],
  ["1000000", range],
  [FORTY_NINES, range],
];

test("parseBill: S-6 values", () => {
  for (const [text, expected] of billCases) {
    assert.deepEqual(parseBill(text), expected, `bill ${JSON.stringify(text)}`);
  }
});

// ---- Custom tip (S-6) ------------------------------------------------------
const tipCases = [
  // no message => a valid value
  ["0", ok(0)],
  ["12.5", ok(1250)],
  ["12.55", ok(1255)],
  ["100", ok(10000)],
  // format message
  ["12.555", format],
  ["-1", format],
  ["15%", format],
  ["abc", format],
  // range message
  ["100.01", range],
  ["101", range],
];

test("parseTip: S-6 values", () => {
  for (const [text, expected] of tipCases) {
    assert.deepEqual(parseTip(text), expected, `tip ${JSON.stringify(text)}`);
  }
});

// ---- People (S-6) ----------------------------------------------------------
const peopleCases = [
  // no message => a valid value
  ["1", ok(1)],
  ["100", ok(100)],
  ["007", ok(7)],
  [" 4 ", ok(4)], // 4 with a space before and after
  // format message
  ["2.0", format],
  ["2.5", format],
  ["-1", format],
  ["two", format],
  // range message
  ["0", range],
  ["000", range],
  ["101", range],
];

test("parsePeople: S-6 values", () => {
  for (const [text, expected] of peopleCases) {
    assert.deepEqual(parsePeople(text), expected, `people ${JSON.stringify(text)}`);
  }
});

// ---- Empty, spaces only, and whitespace-wrapped valid values ---------------
test("empty text is empty for every field", () => {
  assert.deepEqual(parseBill(""), empty);
  assert.deepEqual(parseTip(""), empty);
  assert.deepEqual(parsePeople(""), empty);
});

test("spaces only is empty for every field", () => {
  const spaces = " \t" + NBSP + " ";
  assert.deepEqual(parseBill(spaces), empty);
  assert.deepEqual(parseTip(spaces), empty);
  assert.deepEqual(parsePeople(spaces), empty);
});

test("a valid value with a tab before and a non-breaking space after", () => {
  assert.deepEqual(parseBill("\t45.5" + NBSP), ok(4550));
  assert.deepEqual(parseTip("\t12.5" + NBSP), ok(1250));
  assert.deepEqual(parsePeople("\t4" + NBSP), ok(4));
});
