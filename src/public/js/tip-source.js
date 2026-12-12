// tip-source.js
//
// Decides which text is the tip: the custom tip field or the selected preset.
// It runs before the tip is parsed. Pure: takes text, returns text.
//
//   customText  the text of the custom tip field.
//   presetValue the value of the selected preset as text, such as "15",
//               or null when no preset is selected.
//
// Returns the text to be parsed as the tip.

export function tipSource(customText, presetValue) {
  // 1. If the custom tip field contains anything other than whitespace,
  //    that text is the tip.
  if (customText.trim() !== "") {
    return customText;
  }
  // 2. Otherwise, if a preset is selected, the preset is the tip.
  if (presetValue !== null) {
    return presetValue;
  }
  // 3. Otherwise the tip is empty.
  return "";
}
