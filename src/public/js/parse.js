// parse.js
//
// Decides what counts as a valid number for each field. One rule, shared by
// every field, so parsing is the same everywhere and can be tested alone.
//
// Each function returns one of:
//   { status: "empty" }
//   { status: "ok", value: wholeNumber }
//   { status: "error", kind: "format" }
//   { status: "error", kind: "range" }
//
// Pure: takes text, returns a value. It never touches the page.

// A decimal field: one or more digits 0-9, then optionally a point and one or
// two digits. The bill and the tip are decimal fields.
const DECIMAL = /^[0-9]+(\.[0-9]{1,2})?$/;

// A whole-number field: one or more digits 0-9 and nothing else. People is a
// whole-number field.
const WHOLE = /^[0-9]+$/;

// Build the whole-number value of a decimal field in 0.01 units, handling the
// characters directly rather than converting to a fraction and multiplying.
// `text` has already passed the DECIMAL format check.
function decimalUnits(text) {
  const pointAt = text.indexOf(".");
  const wholePart = pointAt === -1 ? text : text.slice(0, pointAt);
  const fractionPart = pointAt === -1 ? "" : text.slice(pointAt + 1);
  // Pad the decimals to two digits: "5" -> "50", "" -> "00".
  const decimals = (fractionPart + "00").slice(0, 2);
  return Number(wholePart) * 100 + Number(decimals);
}

// The length, in digits, of the part before the point once leading zeros are
// removed. Used to reject very long numbers without building them.
function wholeDigitLength(text) {
  const pointAt = text.indexOf(".");
  const wholePart = pointAt === -1 ? text : text.slice(0, pointAt);
  const trimmed = wholePart.replace(/^0+/, "");
  return trimmed.length; // "" means the part is zero: length 0.
}

// A decimal field (bill, tip). `maxWholeDigits` caps the part before the point;
// `lowest` and `highest` are the inclusive limits in 0.01 units.
function parseDecimal(text, maxWholeDigits, lowest, highest) {
  const trimmed = text.trim();
  if (trimmed === "") {
    return { status: "empty" };
  }
  if (!DECIMAL.test(trimmed)) {
    return { status: "error", kind: "format" };
  }
  if (wholeDigitLength(trimmed) > maxWholeDigits) {
    return { status: "error", kind: "range" };
  }
  const value = decimalUnits(trimmed);
  if (value < lowest || value > highest) {
    return { status: "error", kind: "range" };
  }
  return { status: "ok", value };
}

export function parseBill(text) {
  // 0.01 to 999999.99, so 1 to 99999999 units, up to 6 whole digits.
  return parseDecimal(text, 6, 1, 99999999);
}

export function parseTip(text) {
  // 0% to 100%, so 0 to 10000 units, up to 3 whole digits.
  return parseDecimal(text, 3, 0, 10000);
}

export function parsePeople(text) {
  const trimmed = text.trim();
  if (trimmed === "") {
    return { status: "empty" };
  }
  if (!WHOLE.test(trimmed)) {
    return { status: "error", kind: "format" };
  }
  if (wholeDigitLength(trimmed) > 3) {
    return { status: "error", kind: "range" };
  }
  const value = Number(trimmed);
  if (value < 1 || value > 100) {
    return { status: "error", kind: "range" };
  }
  return { status: "ok", value };
}
