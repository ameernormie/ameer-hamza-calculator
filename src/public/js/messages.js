// messages.js
//
// The wording of the six messages and the rule for when one shows. Pure, so it
// can be tested without a browser.

// The six texts, word for word from the table in docs/user-stories.md, keyed
// by field (bill, tip, people) and kind (format, range).
export const MESSAGES = {
  bill: {
    format: "Enter the bill as a number like 45 or 45.50.",
    range: "The bill must be between 0.01 and 999999.99.",
  },
  tip: {
    format: "Enter the tip as a number like 15 or 12.5, without the % sign.",
    range: "The tip must be between 0 and 100.",
  },
  people: {
    format: "Enter the number of people as a whole number like 4.",
    range: "The number of people must be between 1 and 100.",
  },
};

// Whether a field is flagged after an event. A flagged field shows its message;
// a quiet field shows none.
//   flagged  whether the field was flagged before the event.
//   event    "input" (typing) or "leave" (blur).
//   status   the status from parse.js: "ok", "empty" or "error".
export function nextFlag(flagged, event, status) {
  if (status === "ok" || status === "empty") {
    return false;
  }
  // status is "error"
  if (event === "leave") {
    return true;
  }
  // event is "input": keep whatever it was.
  return flagged;
}

// The message text if the field is flagged and the result is an error,
// otherwise an empty text.
//   field   "bill", "tip" or "people".
//   flagged whether the field is flagged.
//   result  the result from parse.js.
export function messageFor(field, flagged, result) {
  if (flagged && result.status === "error") {
    return MESSAGES[field][result.kind];
  }
  return "";
}
