# User Stories with Acceptance Criteria

Format: "As a [role], I want [capability], so that [benefit]."

Each story names the job it serves and has acceptance criteria and a status (Implemented or Not implemented, based on what the app does today).

Acceptance criteria cover the normal case and the cases where things go wrong: invalid input, boundary values, very large or very small numbers, and what happens when the user carries on after a result or an error.

## Terms used in the criteria

- **Start state:** the page has just loaded. The bill is empty, 15 is selected, the custom tip is empty, people is 1, and the results are dashes. The cursor is in no field.
- **People:** the field labelled "People (including you)". The number counts everyone who pays a share, the person using the app included.
- **Dashes:** Tip, Total and Each person each show an em dash (—), and the working line and the Person rows are hidden.
- **Tip % column:** the tip percentage I choose. 0, 10, 15 and 20 are presets. Any other tip is typed in the custom tip field.
- **Tip, Total and Each person columns:** the three result figures. For one person, Each person shows the total. When something is left over, the Person rows replace the single figure: on screen nothing shows beside the "Each person" label, and the Person rows are listed under it. In the tables below, "see Person rows" in the Each person column is a note for the reader. Those words never appear on screen.
- **Amounts:** always shown with two decimal places and no commas.
- **Spaces:** any whitespace at the start or end of what I type, including tabs and non-breaking spaces that arrive with pasted text. It is ignored. A field that holds only whitespace counts as empty.
- **Exact characters:** "Persons 1–4" uses an en dash (–), not a hyphen. Division is shown with ÷. The automated tests compare this exact text.
- **Calculation rows:** the 14 rows are numbered 1 to 14 across the stories, and each appears once, under the story it proves. The automated tests hold their own copy of these rows. This document is the authority, and the copy must be kept in step with it. For a row marked "see Person rows", the tests check that there is no Each person figure.

The six messages, word for word:

| Field | Format message | Range message |
|---|---|---|
| Bill | "Enter the bill as a number like 45 or 45.50." | "The bill must be between 0.01 and 999999.99." |
| Custom tip | "Enter the tip as a number like 15 or 12.5, without the % sign." | "The tip must be between 0 and 100." |
| People | "Enter the number of people as a whole number like 4." | "The number of people must be between 1 and 100." |

## S-1 (serves J-3, Implemented)

As a Solo Diner, I want to see the tip and the total for my bill, so that I can pay the right amount without working out a percentage in my head.

Acceptance criteria:

- Given the start state, when I enter the values in the row, then Tip, Total, Each person and the working line read exactly as shown and there are no Person rows.

| Row | Bill | Tip % | People | Tip | Total | Each person | Working line | Person rows |
|---|---|---|---|---|---|---|---|---|
| 2 | 86.40 | 15 | 1 | 12.96 | 99.36 | 99.36 | 86.40 + 12.96 tip = 99.36 | none |

## S-2 (serves J-3, Implemented)

As a Solo Diner, I want to pick a common tip percentage or type my own, so that the tip is the one I have decided to leave.

Acceptance criteria:

- Given the start state, when I enter the values in the row, then Tip, Total, Each person and the working line read exactly as shown and there are no Person rows. The tip is rounded half up to the nearest 0.01.

| Row | Bill | Tip % | People | Tip | Total | Each person | Working line | Person rows |
|---|---|---|---|---|---|---|---|---|
| 8 | 10.20 | 12.5 | 1 | 1.28 | 11.48 | 11.48 | 10.20 + 1.28 tip = 11.48 | none |
| 9 | 10.00 | 12.55 | 1 | 1.26 | 11.26 | 11.26 | 10.00 + 1.26 tip = 11.26 | none |
| 10 | 10.00 | 12.54 | 1 | 1.25 | 11.25 | 11.25 | 10.00 + 1.25 tip = 11.25 | none |
| 11 | 1.00 | 0.5 | 1 | 0.01 | 1.01 | 1.01 | 1.00 + 0.01 tip = 1.01 | none |
| 12 | 1.00 | 0.49 | 1 | 0.00 | 1.00 | 1.00 | 1.00 + 0.00 tip = 1.00 | none |

- Presets and the custom tip:
  - Given bill 86.40, 15 selected and people 4,
  - when I type `12.5` in the custom tip, then no preset is selected and the working line reads "86.40 + 10.80 tip = 97.20 ÷ 4 = 24.30 each".
  - When I select 10, then the custom tip is empty and the working line reads "86.40 + 8.64 tip = 95.04 ÷ 4 = 23.76 each".
  - When I press the right arrow key with 10 focused, then 15 is selected and the working line ends "24.84 each".
  - When I type `15%` in the custom tip and press Tab, then the message "Enter the tip as a number like 15 or 12.5, without the % sign." shows and the results are dashes.
  - When I select 20, then the message is gone, the custom tip is empty, and the working line reads "86.40 + 17.28 tip = 103.68 ÷ 4 = 25.92 each".
  - When I type `5` in the custom tip and then delete it, then no preset is selected, the results are dashes, and there is no message.
- Tab order: given the start state, when I click in the bill and press the Tab key three times, then the focus moves to the presets (the selected one, 15), then to the custom tip, then to people.
  - In Chrome, Edge and Firefox, the Tab key is Tab.
  - In Safari on a Mac with default settings, the Tab key is Option+Tab. By default Safari skips radio buttons when I press Tab alone, so Tab alone moves the focus from the bill straight to the custom tip. This is Safari's own setting, not a fault in the app.

## S-3 (serves J-1, Implemented)

As a Bill Organizer, I want to split the total equally between a number of people, so that I know what to collect from each person.

Acceptance criteria:

- Given the start state, when I enter the values in the row, then Tip, Total, Each person and the working line read exactly as shown and there are no Person rows.

| Row | Bill | Tip % | People | Tip | Total | Each person | Working line | Person rows |
|---|---|---|---|---|---|---|---|---|
| 1 | 86.40 | 15 | 4 | 12.96 | 99.36 | 24.84 | 86.40 + 12.96 tip = 99.36 ÷ 4 = 24.84 each | none |
| 3 | 45 | 0 | 2 | 0.00 | 45.00 | 22.50 | 45.00 + 0.00 tip = 45.00 ÷ 2 = 22.50 each | none |

## S-4 (serves J-1, Implemented)

As a Bill Organizer, I want shares that add up to exactly the total when it does not divide evenly, and to see who pays 0.01 more, so that the shares, mine included, add up to exactly what I paid.

Acceptance criteria:

- Given the start state, when I enter the values in the row, then Tip, Total, the working line and the Person rows read exactly as shown, the Person rows take the place of the single Each person figure, and the amounts in the Person rows add up to the total. The first people pay 0.01 more, one for each 0.01 left over.

| Row | Bill | Tip % | People | Tip | Total | Each person | Working line | Person rows |
|---|---|---|---|---|---|---|---|---|
| 4 | 100.00 | 0 | 3 | 0.00 | 100.00 | see Person rows | 100.00 + 0.00 tip = 100.00 ÷ 3 = 33.33 each, with 0.01 left over | Person 1 pays 33.34; Persons 2–3 pay 33.33 |
| 5 | 100.00 | 0 | 7 | 0.00 | 100.00 | see Person rows | 100.00 + 0.00 tip = 100.00 ÷ 7 = 14.28 each, with 0.04 left over | Persons 1–4 pay 14.29; Persons 5–7 pay 14.28 |
| 6 | 10.01 | 0 | 2 | 0.00 | 10.01 | see Person rows | 10.01 + 0.00 tip = 10.01 ÷ 2 = 5.00 each, with 0.01 left over | Person 1 pays 5.01; Person 2 pays 5.00 |
| 7 | 100.01 | 0 | 3 | 0.00 | 100.01 | see Person rows | 100.01 + 0.00 tip = 100.01 ÷ 3 = 33.33 each, with 0.02 left over | Persons 1–2 pay 33.34; Person 3 pays 33.33 |
| 13 | 0.01 | 15 | 3 | 0.00 | 0.01 | see Person rows | 0.01 + 0.00 tip = 0.01 ÷ 3 = 0.00 each, with 0.01 left over | Person 1 pays 0.01; Persons 2–3 pay 0.00 |
| 14 | 999999.99 | 100 | 100 | 999999.99 | 1999999.98 | see Person rows | 999999.99 + 999999.99 tip = 1999999.98 ÷ 100 = 19999.99 each, with 0.98 left over | Persons 1–98 pay 20000.00; Persons 99–100 pay 19999.99 |

- Largest result and layout: given row 14 on screen, when the window is 320 pixels wide, then nothing is cut off and the page does not scroll sideways.
- Changing the people after a result:
  - Given bill 86.40, 15 selected and people 4, with the working line ending "24.84 each",
  - when I delete the 4, then the results are dashes and there is no message.
  - When I type 5, then the working line reads "86.40 + 12.96 tip = 99.36 ÷ 5 = 19.87 each, with 0.01 left over", with the Person rows "Person 1 pays 19.88" and "Persons 2–5 pay 19.87".
  - When I change it back to 4, then the Person rows disappear and the working line ends "24.84 each".

## S-5 (serves J-2, Implemented)

As a Bill Organizer, I want to see the working that shows how the figures were reached, so that the people I collect from can check it before they pay.

Acceptance criteria:

- Given one person (row 2), when the result shows, then the working line stops at the total, with no "÷ 1": "86.40 + 12.96 tip = 99.36".
- Given an even split between two or more people (rows 1 and 3), when the result shows, then the working line ends with the share and the word "each": "86.40 + 12.96 tip = 99.36 ÷ 4 = 24.84 each".
- Given a total that does not divide evenly (rows 4 to 7, 13 and 14), when the result shows, then the working line ends with the lower share, the word "each" and the amount left over: "100.00 + 0.00 tip = 100.00 ÷ 7 = 14.28 each, with 0.04 left over".
- Given the values of any of rows 1 to 14, when the result shows, then the working line reads exactly as shown in that row.
- Given the results are dashes, when I look for the working line, then it is hidden.

## S-6 (serves J-4, Implemented)

As a Bill Organizer, I want a clear message when something I typed is not valid, and to carry on once I have corrected it without ever seeing an old or guessed figure, so that I never tell anyone a wrong amount.

Acceptance criteria:

For every case below that shows a message, the results are dashes and the field still contains exactly what I typed.

- Bill: given the start state, when I type the value into the bill and press Tab, then:
  - no message shows for `45`, 45 with a space before and after, `007`, `0.01` and `999999.99`.
  - "Enter the bill as a number like 45 or 45.50." shows for `10.999`, `.5`, `5.`, `12,50`, `1,234.50`, `$45`, `1e3`, `-5`, `abc` and `4 5` (a 4, a space and a 5).
  - "The bill must be between 0.01 and 999999.99." shows for `0`, `000`, `0.00`, `1000000` and a 40-digit number.
- Custom tip: given the start state with `50` typed in the bill, so that the working line reads "50.00 + 7.50 tip = 57.50", when I type the value into the custom tip and press Tab, then:
  - no message shows and the working line reads as shown for these four values.

| Custom tip | Working line |
|---|---|
| `0` | 50.00 + 0.00 tip = 50.00 |
| `12.5` | 50.00 + 6.25 tip = 56.25 |
| `12.55` | 50.00 + 6.28 tip = 56.28 |
| `100` | 50.00 + 50.00 tip = 100.00 |

  - "Enter the tip as a number like 15 or 12.5, without the % sign." shows and the results change to dashes for `12.555`, `-1`, `15%` and `abc`.
  - "The tip must be between 0 and 100." shows and the results change to dashes for `100.01` and `101`.
- People: given the start state with `50` typed in the bill, so that the working line reads "50.00 + 7.50 tip = 57.50", when I replace the people with the value and press Tab, then:
  - no message shows and the working line reads as shown for these four values.

| People | Working line |
|---|---|
| `1` | 50.00 + 7.50 tip = 57.50 |
| `100` | 50.00 + 7.50 tip = 57.50 ÷ 100 = 0.57 each, with 0.50 left over |
| `007` | 50.00 + 7.50 tip = 57.50 ÷ 7 = 8.21 each, with 0.03 left over |
| 4 with a space before and after | 50.00 + 7.50 tip = 57.50 ÷ 4 = 14.37 each, with 0.02 left over |

  - "Enter the number of people as a whole number like 4." shows and the results change to dashes for `2.0`, `2.5`, `-1` and `two`.
  - "The number of people must be between 1 and 100." shows and the results change to dashes for `0`, `000` and `101`.
- Empty:
  - Given the bill or the people field, when I leave it empty or containing only spaces, then the results are dashes and no message shows.
  - Given the custom tip is empty or contains only spaces, when no preset is selected, then the results are dashes and no message shows. When a preset is selected, the selected preset is the tip.
  - Given the start state with `50` typed in the bill, when I type a single space in the custom tip, then no preset is selected, the results are dashes and no message shows. Typing a space deselects the presets like any other typing.
- Pasting: given any value listed above, when I paste it instead of typing it, then the outcome is the same. A pasted value with a tab or a non-breaking space before or after it gives the same outcome as the value alone.
- Typing never leaves an old number on screen: given the start state, when I type `86.40` into the bill one character at a time, then after each character the working line and message are as shown.

| Bill field | Working line | Message |
|---|---|---|
| `8` | 8.00 + 1.20 tip = 9.20 | none |
| `86` | 86.00 + 12.90 tip = 98.90 | none |
| `86.` | dashes | none |
| `86.4` | 86.40 + 12.96 tip = 99.36 | none |
| `86.40` | 86.40 + 12.96 tip = 99.36 | none |

- Recovering from an error in the bill:
  - Given the start state, when I type `12,50` in the bill and press Tab, then "Enter the bill as a number like 45 or 45.50." shows and the results are dashes.
  - When I click in the bill, select all of its text and type `0`, then type `.`, then type `5`, then delete the `5`, then press Tab, then after each of these five steps the bill field, the message and the working line are as shown, one table row per step. Once the message has cleared, it does not come back until I leave the field again.

| Bill field | Message | Working line |
|---|---|---|
| `0` | "The bill must be between 0.01 and 999999.99." | dashes |
| `0.` | "Enter the bill as a number like 45 or 45.50." | dashes |
| `0.5` | none | 0.50 + 0.08 tip = 0.58 |
| `0.` (after deleting the 5) | none | dashes |
| `0.`, then Tab | "Enter the bill as a number like 45 or 45.50." | dashes |

- Two errors, the Enter key and reload:
  - Given the start state, when I enter `abc` in the bill and `0` in people, leaving each with Tab, then "Enter the bill as a number like 45 or 45.50." shows beside the bill and "The number of people must be between 1 and 100." shows beside people.
  - When I press Enter in each field, then nothing changes.
  - When I change the bill to `50`, then the bill message clears, the people message stays, and the results are still dashes.
  - When I change people to `2`, then the working line reads "50.00 + 7.50 tip = 57.50 ÷ 2 = 28.75 each".
  - When I reload the page, then it is back in the start state.

## Future stories

These are not built. Their criteria are drafts and must be agreed before the story is started.

## S-7 (serves J-1, Not implemented)

As a Bill Organizer, I want to round each share up so that everyone pays the same amount, so that nobody is singled out to pay 0.01 more.

Acceptance criteria (draft):

- Given bill 100.00, tip 0 and people 3, when I choose to round the shares up, then each person pays 33.34 and the extra 0.02 is shown as collected over the total. It is not added to the tip.

## S-8 (serves J-3, Not implemented)

As a Solo Diner, I want the tip calculated on the bill before tax, so that I do not tip on the tax.

Acceptance criteria (draft):

- Given a bill of 110.00 that includes 10.00 of tax, and 15 selected, when I ask for the tip on the amount before tax, then the tip is 15.00 and the total is 125.00.

## S-9 (serves J-2, Not implemented)

As a Bill Organizer, I want to send the result to the people at the table, so that each of them can check the working on their own phone.

Acceptance criteria (draft):

- Given row 5 on screen, when I share the result, then the text I send contains the working line and the Person rows exactly as shown on screen.

## S-10 (serves J-2, Not implemented)

As a Bill Organizer, I want the working to show the tip percentage, so that the people I collect from can check the tip as well as the split.

Acceptance criteria (draft):

- Given row 1 on screen, when the result shows, then the working line names the percentage: "86.40 + 15% tip 12.96 = 99.36 ÷ 4 = 24.84 each".
