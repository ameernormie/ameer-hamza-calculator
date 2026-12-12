// calculate.test.js
//
// Tests the money pipeline: parse.js -> calculate.js -> describe.js, as text.
//
// docs/user-stories.md is the authority. The rows below are this file's own
// copy of the 14 calculation rows from it. When a row changes there, this copy
// must be changed to match. The ÷ (U+00F7) and – (U+2013) characters are the
// exact characters the app must produce.

import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBill, parseTip, parsePeople } from "../public/js/parse.js";
import { calculate } from "../public/js/calculate.js";
import { describe, formatAmount } from "../public/js/describe.js";

// Run the full pipeline on typed text. Throws if any field does not parse to a
// whole number, so a mistake in the test data cannot pass silently.
function run(billText, tipText, peopleText) {
  const bill = parseBill(billText);
  const tip = parseTip(tipText);
  const people = parsePeople(peopleText);
  assert.equal(bill.status, "ok", `bill ${JSON.stringify(billText)} should parse`);
  assert.equal(tip.status, "ok", `tip ${JSON.stringify(tipText)} should parse`);
  assert.equal(people.status, "ok", `people ${JSON.stringify(peopleText)} should parse`);
  return describe(calculate(bill.value, tip.value, people.value));
}

// The sentinel used in docs/user-stories.md for a row whose single figure is
// replaced by Person rows.
const SEE_ROWS = "see Person rows";

// ---- Part 1: the 14 calculation rows ---------------------------------------
// Fields: row, bill, tipPct, people, tip, total, each, workingLine, personRows.
const ROWS = [
  {
    row: 1, bill: "86.40", tipPct: "15", people: "4",
    tip: "12.96", total: "99.36", each: "24.84",
    workingLine: "86.40 + 12.96 tip = 99.36 ÷ 4 = 24.84 each",
    personRows: [],
  },
  {
    row: 2, bill: "86.40", tipPct: "15", people: "1",
    tip: "12.96", total: "99.36", each: "99.36",
    workingLine: "86.40 + 12.96 tip = 99.36",
    personRows: [],
  },
  {
    row: 3, bill: "45", tipPct: "0", people: "2",
    tip: "0.00", total: "45.00", each: "22.50",
    workingLine: "45.00 + 0.00 tip = 45.00 ÷ 2 = 22.50 each",
    personRows: [],
  },
  {
    row: 4, bill: "100.00", tipPct: "0", people: "3",
    tip: "0.00", total: "100.00", each: SEE_ROWS,
    workingLine: "100.00 + 0.00 tip = 100.00 ÷ 3 = 33.33 each, with 0.01 left over",
    personRows: ["Person 1 pays 33.34", "Persons 2–3 pay 33.33"],
  },
  {
    row: 5, bill: "100.00", tipPct: "0", people: "7",
    tip: "0.00", total: "100.00", each: SEE_ROWS,
    workingLine: "100.00 + 0.00 tip = 100.00 ÷ 7 = 14.28 each, with 0.04 left over",
    personRows: ["Persons 1–4 pay 14.29", "Persons 5–7 pay 14.28"],
  },
  {
    row: 6, bill: "10.01", tipPct: "0", people: "2",
    tip: "0.00", total: "10.01", each: SEE_ROWS,
    workingLine: "10.01 + 0.00 tip = 10.01 ÷ 2 = 5.00 each, with 0.01 left over",
    personRows: ["Person 1 pays 5.01", "Person 2 pays 5.00"],
  },
  {
    row: 7, bill: "100.01", tipPct: "0", people: "3",
    tip: "0.00", total: "100.01", each: SEE_ROWS,
    workingLine: "100.01 + 0.00 tip = 100.01 ÷ 3 = 33.33 each, with 0.02 left over",
    personRows: ["Persons 1–2 pay 33.34", "Person 3 pays 33.33"],
  },
  {
    row: 8, bill: "10.20", tipPct: "12.5", people: "1",
    tip: "1.28", total: "11.48", each: "11.48",
    workingLine: "10.20 + 1.28 tip = 11.48",
    personRows: [],
  },
  {
    row: 9, bill: "10.00", tipPct: "12.55", people: "1",
    tip: "1.26", total: "11.26", each: "11.26",
    workingLine: "10.00 + 1.26 tip = 11.26",
    personRows: [],
  },
  {
    row: 10, bill: "10.00", tipPct: "12.54", people: "1",
    tip: "1.25", total: "11.25", each: "11.25",
    workingLine: "10.00 + 1.25 tip = 11.25",
    personRows: [],
  },
  {
    row: 11, bill: "1.00", tipPct: "0.5", people: "1",
    tip: "0.01", total: "1.01", each: "1.01",
    workingLine: "1.00 + 0.01 tip = 1.01",
    personRows: [],
  },
  {
    row: 12, bill: "1.00", tipPct: "0.49", people: "1",
    tip: "0.00", total: "1.00", each: "1.00",
    workingLine: "1.00 + 0.00 tip = 1.00",
    personRows: [],
  },
  {
    row: 13, bill: "0.01", tipPct: "15", people: "3",
    tip: "0.00", total: "0.01", each: SEE_ROWS,
    workingLine: "0.01 + 0.00 tip = 0.01 ÷ 3 = 0.00 each, with 0.01 left over",
    personRows: ["Person 1 pays 0.01", "Persons 2–3 pay 0.00"],
  },
  {
    row: 14, bill: "999999.99", tipPct: "100", people: "100",
    tip: "999999.99", total: "1999999.98", each: SEE_ROWS,
    workingLine: "999999.99 + 999999.99 tip = 1999999.98 ÷ 100 = 19999.99 each, with 0.98 left over",
    personRows: ["Persons 1–98 pay 20000.00", "Persons 99–100 pay 19999.99"],
  },
];

// Read a Person row back into the persons it covers and the amount they pay.
const ONE_PERSON = /^Person (\d+) pays (\d+\.\d{2})$/;
const SEVERAL = /^Persons (\d+)–(\d+) pay (\d+\.\d{2})$/;

function amountToUnits(text) {
  const [whole, frac] = text.split(".");
  return Number(whole) * 100 + Number(frac);
}

// Returns { persons: [indices], unitsTotal } for a row, or throws on a bad row.
function readRow(text) {
  let m = ONE_PERSON.exec(text);
  if (m) {
    const n = Number(m[1]);
    return { persons: [n], unitsTotal: amountToUnits(m[2]) };
  }
  m = SEVERAL.exec(text);
  assert.ok(m, `Person row not understood: ${JSON.stringify(text)}`);
  const from = Number(m[1]);
  const to = Number(m[2]);
  const units = amountToUnits(m[3]);
  const persons = [];
  for (let i = from; i <= to; i++) persons.push(i);
  return { persons, unitsTotal: units * persons.length };
}

// Check that two Person rows cover 1..people with none missed or repeated, and
// that the amounts add up to `totalUnits`.
function checkRowsSumAndCover(personRows, people, totalUnits) {
  const seen = new Set();
  let sum = 0;
  for (const text of personRows) {
    const { persons, unitsTotal } = readRow(text);
    for (const p of persons) {
      assert.ok(!seen.has(p), `person ${p} repeated`);
      seen.add(p);
    }
    sum += unitsTotal;
  }
  assert.equal(seen.size, people, "every person covered exactly once");
  for (let i = 1; i <= people; i++) {
    assert.ok(seen.has(i), `person ${i} missing`);
  }
  assert.equal(sum, totalUnits, "Person rows add up to the total");
}

test("the 14 calculation rows", () => {
  for (const r of ROWS) {
    const got = run(r.bill, r.tipPct, r.people);
    const where = `row ${r.row}`;
    assert.equal(got.tip, r.tip, `${where} tip`);
    assert.equal(got.total, r.total, `${where} total`);
    assert.equal(got.workingLine, r.workingLine, `${where} working line`);
    assert.deepEqual(got.personRows, r.personRows, `${where} person rows`);
    if (r.each === SEE_ROWS) {
      assert.equal(got.each, null, `${where} each is null`);
      // The amounts in the Person rows add up to the total.
      const totalUnits = amountToUnits(r.total);
      checkRowsSumAndCover(got.personRows, Number(r.people), totalUnits);
    } else {
      assert.equal(got.each, r.each, `${where} each`);
    }
  }
});

// ---- Part 2: the other working lines ---------------------------------------
// Every working line quoted in the step-by-step checks and the small tables
// under S-2, S-4 and S-6 (those not already among the 14 rows).
const LINES = [
  // S-2 presets and the custom tip
  { bill: "86.40", tip: "12.5", people: "4", line: "86.40 + 10.80 tip = 97.20 ÷ 4 = 24.30 each" },
  { bill: "86.40", tip: "10", people: "4", line: "86.40 + 8.64 tip = 95.04 ÷ 4 = 23.76 each" },
  { bill: "86.40", tip: "20", people: "4", line: "86.40 + 17.28 tip = 103.68 ÷ 4 = 25.92 each" },
  // S-4 changing the people after a result
  {
    bill: "86.40", tip: "15", people: "5",
    line: "86.40 + 12.96 tip = 99.36 ÷ 5 = 19.87 each, with 0.01 left over",
    personRows: ["Person 1 pays 19.88", "Persons 2–5 pay 19.87"],
  },
  // S-6 custom tip table (bill 50)
  { bill: "50", tip: "0", people: "1", line: "50.00 + 0.00 tip = 50.00" },
  { bill: "50", tip: "12.5", people: "1", line: "50.00 + 6.25 tip = 56.25" },
  { bill: "50", tip: "12.55", people: "1", line: "50.00 + 6.28 tip = 56.28" },
  { bill: "50", tip: "100", people: "1", line: "50.00 + 50.00 tip = 100.00" },
  // S-6 people table (bill 50, tip 15)
  { bill: "50", tip: "15", people: "1", line: "50.00 + 7.50 tip = 57.50" },
  { bill: "50", tip: "15", people: "100", line: "50.00 + 7.50 tip = 57.50 ÷ 100 = 0.57 each, with 0.50 left over" },
  { bill: "50", tip: "15", people: "007", line: "50.00 + 7.50 tip = 57.50 ÷ 7 = 8.21 each, with 0.03 left over" },
  { bill: "50", tip: "15", people: " 4 ", line: "50.00 + 7.50 tip = 57.50 ÷ 4 = 14.37 each, with 0.02 left over" },
  // S-6 two errors: bill 50, people 2
  { bill: "50", tip: "15", people: "2", line: "50.00 + 7.50 tip = 57.50 ÷ 2 = 28.75 each" },
  // S-6 typing never leaves an old number (bill one character at a time)
  { bill: "8", tip: "15", people: "1", line: "8.00 + 1.20 tip = 9.20" },
  { bill: "86", tip: "15", people: "1", line: "86.00 + 12.90 tip = 98.90" },
  { bill: "86.4", tip: "15", people: "1", line: "86.40 + 12.96 tip = 99.36" },
  { bill: "86.40", tip: "15", people: "1", line: "86.40 + 12.96 tip = 99.36" },
  // S-6 recovering from an error in the bill
  { bill: "0.5", tip: "15", people: "1", line: "0.50 + 0.08 tip = 0.58" },
];

test("the other working lines", () => {
  for (const c of LINES) {
    const got = run(c.bill, c.tip, c.people);
    const where = `${c.bill} / ${c.tip} / ${c.people}`;
    assert.equal(got.workingLine, c.line, `${where} working line`);
    if (c.personRows) {
      assert.deepEqual(got.personRows, c.personRows, `${where} person rows`);
    }
  }
});

test("working lines quoted only by their end (ends '24.84 each')", () => {
  const got = run("86.40", "15", "4");
  assert.ok(got.workingLine.endsWith("24.84 each"), got.workingLine);
});

// ---- Part 3: shares always add up ------------------------------------------
function checkAddUp(billUnits, rateUnits) {
  for (let people = 1; people <= 100; people++) {
    const result = calculate(billUnits, rateUnits, people);
    const d = describe(result);
    if (d.each === null) {
      // Person rows present: read them back and check coverage and sum.
      checkRowsSumAndCover(d.personRows, people, result.total);
    } else {
      // No Person rows: the share times the number of people is the total.
      assert.equal(d.personRows.length, 0);
      assert.equal(amountToUnits(d.each) * people, result.total,
        `share x people == total for bill=${billUnits} people=${people}`);
    }
  }
}

test("shares always add up (small bills, tip 0)", () => {
  // Every bill from 0.01 to 100.00 with a tip of 0.
  for (let bill = 1; bill <= 10000; bill++) {
    checkAddUp(bill, 0);
  }
});

test("shares always add up (largest totals, tip 100)", () => {
  // The six bills from 999999.94 to 999999.99 with a tip of 100.
  for (let bill = 99999994; bill <= 99999999; bill++) {
    checkAddUp(bill, 10000);
  }
});

// A direct check of formatAmount's examples from the design.
test("formatAmount examples", () => {
  assert.equal(formatAmount(4550), "45.50");
  assert.equal(formatAmount(1), "0.01");
  assert.equal(formatAmount(0), "0.00");
  assert.equal(formatAmount(199999998), "1999999.98");
});
