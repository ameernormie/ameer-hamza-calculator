// messages.test.js
//
// Checks the six message texts, and replays the "Recovering from an error in
// the bill" check from S-6 step by step, comparing the message after each step.

import { test } from "node:test";
import assert from "node:assert/strict";
import { MESSAGES, nextFlag, messageFor } from "../public/js/messages.js";
import { parseBill } from "../public/js/parse.js";

test("the six message texts", () => {
  assert.equal(MESSAGES.bill.format, "Enter the bill as a number like 45 or 45.50.");
  assert.equal(MESSAGES.bill.range, "The bill must be between 0.01 and 999999.99.");
  assert.equal(MESSAGES.tip.format, "Enter the tip as a number like 15 or 12.5, without the % sign.");
  assert.equal(MESSAGES.tip.range, "The tip must be between 0 and 100.");
  assert.equal(MESSAGES.people.format, "Enter the number of people as a whole number like 4.");
  assert.equal(MESSAGES.people.range, "The number of people must be between 1 and 100.");
});

// Replay the bill field through a sequence of events, as app.js would: on each
// event, re-parse the current text, update the flag, and read the message.
test("recovering from an error in the bill (S-6), step by step", () => {
  let flagged = false;

  // Apply one event and return the message now showing for the bill.
  function step(text, event) {
    const result = parseBill(text);
    flagged = nextFlag(flagged, event, result.status);
    return messageFor("bill", flagged, result);
  }

  // Precondition: type `12,50` and press Tab -> the format message shows.
  assert.equal(step("12,50", "input"), "");
  assert.equal(step("12,50", "leave"), MESSAGES.bill.format);

  // The five steps, one table row per step (S-6).
  // `0`  -> range message, dashes
  assert.equal(step("0", "input"), MESSAGES.bill.range);
  // `0.` -> format message, dashes
  assert.equal(step("0.", "input"), MESSAGES.bill.format);
  // `0.5` -> no message, working line
  assert.equal(step("0.5", "input"), "");
  // `0.` (after deleting the 5) -> no message, dashes
  // Once the message has cleared, it does not come back until I leave again.
  assert.equal(step("0.", "input"), "");
  // `0.`, then Tab -> format message, dashes
  assert.equal(step("0.", "leave"), MESSAGES.bill.format);
});
