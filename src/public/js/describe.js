// describe.js
//
// Turns the result of calculate() into the exact words on screen. Kept apart
// from the page so the rows can be tested as text. Pure.
//
// Exact characters: single ordinary spaces between the parts; the division
// sign ÷ (U+00F7); an en dash (U+2013) between the two numbers in a range.

const DIVIDE = "÷";
const EN_DASH = "–";

// A whole number of 0.01 units as a string with two decimal places and no
// locale formatting, so no commas can appear: 4550 -> "45.50", 1 -> "0.01".
export function formatAmount(units) {
  const whole = Math.floor(units / 100);
  const remainder = units % 100;
  return whole + "." + String(remainder).padStart(2, "0");
}

// One Person row covering persons `from` to `to`, who each pay `amount` (a
// formatted string). One person: "Person 3 pays 33.33". Several: "Persons
// 1–2 pay 33.34".
function personRow(from, to, amount) {
  if (from === to) {
    return `Person ${from} pays ${amount}`;
  }
  return `Persons ${from}${EN_DASH}${to} pay ${amount}`;
}

export function describe(result) {
  const { tip, total, people, base, leftover } = result;

  const billText = formatAmount(result.bill);
  const tipText = formatAmount(tip);
  const totalText = formatAmount(total);
  const prefix = `${billText} + ${tipText} tip = ${totalText}`;

  const out = {
    tip: tipText,
    total: totalText,
    each: null,
    workingLine: "",
    personRows: [],
  };

  if (people === 1) {
    // One person: the working line stops at the total, with no "÷ 1".
    out.each = totalText;
    out.workingLine = prefix;
    return out;
  }

  const baseText = formatAmount(base);
  const splitPrefix = `${prefix} ${DIVIDE} ${people} = ${baseText} each`;

  if (leftover === 0) {
    // An even split between two or more people.
    out.each = baseText;
    out.workingLine = splitPrefix;
    return out;
  }

  // Something left over: no single figure; two Person rows take its place.
  out.each = null;
  out.workingLine = `${splitPrefix}, with ${formatAmount(leftover)} left over`;
  // The first `leftover` people pay base + 1; everyone else pays base.
  out.personRows = [
    personRow(1, leftover, formatAmount(base + 1)),
    personRow(leftover + 1, people, baseText),
  ];
  return out;
}
