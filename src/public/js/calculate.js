// calculate.js
//
// The money maths, kept apart from wording and from the page. All inputs and
// outputs are whole numbers: the bill and the tip in 0.01 units, the rate in
// 0.01% units, people as a count.
//
// Divide by subtracting the remainder first and then dividing, so that no
// fraction is ever produced.

export function calculate(bill, rate, people) {
  // tip = (bill * rate + 5000) / 10000, remainder discarded.
  // Adding 5000 (half the divisor) before discarding rounds half up.
  const tipNumerator = bill * rate + 5000;
  const tip = (tipNumerator - (tipNumerator % 10000)) / 10000;

  // total = bill + tip
  const total = bill + tip;

  // base = total / people, remainder discarded.
  const base = (total - (total % people)) / people;

  // leftover = total - base * people
  const leftover = total - base * people;

  return { bill, tip, total, people, base, leftover };
}
