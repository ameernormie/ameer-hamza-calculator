// app.js
//
// The only file that touches the page. It holds no rules of its own: it calls
// the five pure files. It keeps three flags and no result, so an old number can
// never be shown. It is checked by hand, through the checks in
// docs/user-stories.md.

import { parseBill, parseTip, parsePeople } from "./parse.js";
import { tipSource } from "./tip-source.js";
import { calculate } from "./calculate.js";
import { describe } from "./describe.js";
import { nextFlag, messageFor } from "./messages.js";

const EM_DASH = "—";

// As the first thing it does, hide the start notice.
document.getElementById("start-notice").hidden = true;

// Elements.
const billInput = document.getElementById("bill");
const tipCustomInput = document.getElementById("tip-custom");
const peopleInput = document.getElementById("people");
const presetRadios = Array.from(document.querySelectorAll('input[name="tip-preset"]'));

const billMessage = document.getElementById("bill-message");
const tipMessage = document.getElementById("tip-message");
const peopleMessage = document.getElementById("people-message");

const resultTip = document.getElementById("result-tip");
const resultTotal = document.getElementById("result-total");
const workingLine = document.getElementById("working-line");
const resultEach = document.getElementById("result-each");
const personRowsList = document.getElementById("person-rows");

// Three flags: whether each field's message is switched on. No result is kept.
let billFlag = false;
let tipFlag = false;
let peopleFlag = false;

// The value of the selected preset as text, or null when none is selected.
function selectedPreset() {
  const checked = presetRadios.find((radio) => radio.checked);
  return checked ? checked.value : null;
}

// Put a message into an element and hide the element when there is no message.
function showMessage(element, text) {
  element.textContent = text;
  element.hidden = text === "";
}

// Show dashes: an em dash in Tip, Total and Each person, with the working line
// and the Person rows hidden.
function showDashes() {
  resultTip.textContent = EM_DASH;
  resultTotal.textContent = EM_DASH;
  resultEach.textContent = EM_DASH;
  workingLine.hidden = true;
  workingLine.textContent = "";
  personRowsList.hidden = true;
  personRowsList.replaceChildren();
}

// The one function that does all the drawing.
function update() {
  // 1. Read the fields.
  const billText = billInput.value;
  const customText = tipCustomInput.value;
  const presetValue = selectedPreset();
  const peopleText = peopleInput.value;

  // 2. Parse. The tip text comes from tip-source first; a preset's value is
  //    parsed like typed text.
  const billResult = parseBill(billText);
  const peopleResult = parsePeople(peopleText);
  const tipText = tipSource(customText, presetValue);
  const tipResult = parseTip(tipText);

  // 3. For each field, write its message and hide the element when empty. The
  //    tip message belongs to the custom tip field, so it follows that text.
  showMessage(billMessage, messageFor("bill", billFlag, billResult));
  showMessage(tipMessage, messageFor("tip", tipFlag, tipResult));
  showMessage(peopleMessage, messageFor("people", peopleFlag, peopleResult));

  // 4. If all three are ok, compute and write the result. Otherwise dashes.
  if (billResult.status === "ok" && tipResult.status === "ok" && peopleResult.status === "ok") {
    const described = describe(calculate(billResult.value, tipResult.value, peopleResult.value));
    resultTip.textContent = described.tip;
    resultTotal.textContent = described.total;
    workingLine.textContent = described.workingLine;
    workingLine.hidden = false;

    if (described.each === null) {
      // Something left over: nothing beside "Each person"; list the Person rows.
      resultEach.textContent = "";
      personRowsList.replaceChildren(
        ...described.personRows.map((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          return li;
        }),
      );
      personRowsList.hidden = false;
    } else {
      resultEach.textContent = described.each;
      personRowsList.replaceChildren();
      personRowsList.hidden = true;
    }
  } else {
    showDashes();
  }
}

// Current parse status for the flag updates.
function billStatus() {
  return parseBill(billInput.value).status;
}
function peopleStatus() {
  return parsePeople(peopleInput.value).status;
}
function tipStatus() {
  return parseTip(tipSource(tipCustomInput.value, selectedPreset())).status;
}

// Events.

// Typing in the bill field.
billInput.addEventListener("input", () => {
  billFlag = nextFlag(billFlag, "input", billStatus());
  update();
});

// Typing in the people field.
peopleInput.addEventListener("input", () => {
  peopleFlag = nextFlag(peopleFlag, "input", peopleStatus());
  update();
});

// Typing in the custom tip field deselects every preset.
tipCustomInput.addEventListener("input", () => {
  for (const radio of presetRadios) {
    radio.checked = false;
  }
  tipFlag = nextFlag(tipFlag, "input", tipStatus());
  update();
});

// Leaving a field (blur).
billInput.addEventListener("blur", () => {
  billFlag = nextFlag(billFlag, "leave", billStatus());
  update();
});
tipCustomInput.addEventListener("blur", () => {
  tipFlag = nextFlag(tipFlag, "leave", tipStatus());
  update();
});
peopleInput.addEventListener("blur", () => {
  peopleFlag = nextFlag(peopleFlag, "leave", peopleStatus());
  update();
});

// Selecting a preset, by mouse or arrow key: empty the custom tip field and
// switch its message off.
for (const radio of presetRadios) {
  radio.addEventListener("change", () => {
    tipCustomInput.value = "";
    tipFlag = false;
    update();
  });
}

// The page being shown, including after a reload or the Back button: put every
// field back to the start state, clear the flags, then update. The cursor is
// moved into no field.
window.addEventListener("pageshow", () => {
  billInput.value = "";
  tipCustomInput.value = "";
  peopleInput.value = "1";
  for (const radio of presetRadios) {
    radio.checked = radio.value === "15";
  }
  billFlag = false;
  tipFlag = false;
  peopleFlag = false;
  update();
});

// Draw once at start, in case pageshow has already fired.
update();
