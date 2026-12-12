# Design

This document explains how the app is built. The other three documents say who it is for and what it must do:

- [App Roles](app-roles.md)
- [Jobs To Be Done](jobs-to-be-done.md)
- [User Stories with Acceptance Criteria](user-stories.md)

Where this document and `docs/user-stories.md` both give a piece of on-screen text, `docs/user-stories.md` is the authority. All file paths below are relative to the project folder.

## 1. The Problem

When a group shares a restaurant bill, one person ends up working out what everyone owes, usually on a phone with the others waiting. Doing it by hand is slow and easy to get wrong: the tip is a percentage that has to be added before dividing, and many totals do not divide evenly, so the shares come up short. Mistakes are awkward because they involve other people's money, and the others want to see how the figure was reached before they pay. This app takes the bill, a tip percentage and the number of people, and shows the tip, the total, what each person pays and the working behind it. If something typed is not a valid number, it says so plainly and shows no result, never a guess and never an old figure.

## 2. The Technical Plan

### The idea

The app is a short pipeline that turns the text in the fields into the words on the screen. It runs again from the start on every keystroke. Nothing remembers a previous result, so an old number can never be left on screen: there is no old number anywhere to show.

Every rule lives in one of five "pure" files: `parse.js`, `tip-source.js`, `calculate.js`, `describe.js` and `messages.js`. Pure means they take values and return values, and never touch the page. They hold every rule about numbers, wording, messages and where the tip comes from, so they can be tested with Node alone, without a browser. A sixth file, `app.js`, connects them to the page. It is checked by hand.

### From keystroke to result

```
bill text ────┐
tip preset ───┤                                yes
tip text ─────┼─► parse ─► all three valid? ───────► calculate ─► describe ─┐
people text ──┘                 │                                           ├─► page
                                │ no                                        │
                                └────────────► dashes, line and rows hidden ┘
```

- **Tip source** decides which text is the tip: the custom tip field or the selected preset. It runs before the tip is parsed.
- **Parse** reads the text of one field and returns one of three outcomes: empty, a whole number, or an error marked as "format" or "range".
- **Calculate** takes three whole numbers (bill, tip rate, people) and returns the tip, the total, the lower share and the amount left over.
- **Describe** turns that result into the exact words on screen: the Tip, Total and Each person figures, the working line and the Person rows.
- **Messages** decides whether a field's message shows, and holds the six texts.
- **The page code** reads the fields, runs the stages and writes the outcome. It is the only part that touches the page.

### Money is counted in whole units

Decimal fractions are not exact in JavaScript: 10.20 × 12.5% comes out as 1.27 when the right answer is 1.28. So the app never holds money as a fraction.

- The bill is held as a whole number of 0.01 units. "45.5" is 4550.
- The tip rate is held as a whole number of 0.01% units. "12.5" is 1250.
- Text becomes a whole number by handling the characters, not by converting to a fraction and multiplying.

```
tip      = (bill × rate + 5000) ÷ 10000, remainder discarded
total    = bill + tip
base     = total ÷ people, remainder discarded
leftover = total − base × people
```

Adding 5000, half of the divisor, before discarding the remainder rounds the tip half up to the nearest 0.01. The first `leftover` people pay `base + 1`, and everyone else pays `base`, so the shares always add up to the total. The largest value that can occur along the way is about one million million, far inside the range where JavaScript whole numbers are exact.

### When a message shows

Each of the three fields remembers one fact: whether its message is switched on.

```
                leave the field while its text is invalid
     ┌───────┐ ─────────────────────────────────────────► ┌─────────┐
     │ quiet │                                            │ flagged │
     └───────┘ ◄───────────────────────────────────────── └─────────┘
                text becomes valid or empty,
                or a preset is picked (tip only)
```

While a field is flagged, its message is chosen from the current text on every keystroke, so it can change from the range message to the format message as the user types. While a field is quiet, no message shows, whatever the text is. The results do not wait for the message: they are dashes the moment any field is not valid.

### The tip has two controls and one value

The tip comes from one source at a time:

1. If the custom tip field contains anything other than whitespace, that text is the tip.
2. Otherwise, if a preset is selected, the preset is the tip.
3. Otherwise the tip is empty, and the results are dashes with no message.

This rule is a pure function in a file of its own, `tip-source.js`, with its own test.

Typing in the custom tip field deselects the presets. Picking a preset empties the custom tip field and switches its message off.

### The server

The same JavaScript module files run in the browser and in Node's test runner, with no build step. Browsers will not load modules from a page opened straight from disk, so a small server written for this project hands the files to the browser. It does nothing else: every calculation happens in the browser. It uses only what is built into Node, so there is nothing to install, and the page loads nothing from the internet.

### What the screen contains

One column, top to bottom. The same layout is used on a phone and a computer.

```
┌──────────────────────────────────────────────┐
│ Tip and Bill Splitter                        │
│                                              │
│ Bill             [              ]            │
│                  message                     │
│ Tip              (0%) (10%) (•15%) (20%)     │
│ Custom tip (%)   [              ]            │
│                  message                     │
│ People (including you)                       │
│                  [ 1            ]            │
│                  message                     │
│                                              │
│ Tip              12.96                       │
│ Total            99.36                       │
│ 86.40 + 12.96 tip = 99.36 ÷ 5 = 19.87 each,  │
│ with 0.01 left over                          │
│ Each person                                  │
│   Person 1 pays 19.88                        │
│   Persons 2–5 pay 19.87                      │
└──────────────────────────────────────────────┘
```

The "Each person" label is always shown. Beside it is either the single figure, an em dash, or, when something is left over, nothing, with the Person rows listed under it. The words "see Person rows" in the tables of `docs/user-stories.md` are a note in those tables. They never appear on screen.

The page also holds a start notice, described in step 9. It shows only when the page has been opened without the app running, and is not drawn above.

## 3. Alternatives

| Considered | Ruled out because |
|---|---|
| Opening `index.html` by double-click, with no server | Browsers refuse to load JavaScript modules from a file on disk. Ordinary scripts would load that way, but the author wants the same module files to run in the browser and in Node's test runner with no build step, and that needs a server. Someone who does open the file by double-click sees a notice telling them to run `npm start`. |
| TypeScript, or any build step | A build step is one more thing that can fail on the reviewer's computer. The app is small enough for plain JavaScript that the browser and Node both run as written. |
| npm packages for the server or the tests | `npm install` needs the network and is the only step that can fail for reasons outside the app. Node's built-in web server and test runner are enough. |
| The browser's built-in number field | It reports "abc" and an empty field the same way, so the app could not treat empty as "no message" and "abc" as an error. It also accepts forms we reject, such as `1e3`. Text fields that ask the phone for a numeric keypad are used instead. |
| Ordinary decimal arithmetic | It gives 1.27 for 10.20 × 12.5%, where the agreed answer is 1.28. Whole units make that error impossible. |
| Rounding each share up, with the extra going to the tip | The Organizer has already paid an exact amount, and rounding changes what people pay. It is kept as future story S-7. |
| A third "Table Guest" role for the people who are asked to pay | They never use the app; they look at the Organizer's phone. Their need to check the figure reaches the app through the Organizer, so it is covered by job J-2 and story S-5. A third role would add documents without adding a feature. |
| Showing the last valid result while the input is invalid | An old number looks the same as a current one. Someone reading it out to the table would be asking for the wrong amount. The results show dashes instead. |
| Showing a message on every keystroke | "0" and "12." are invalid on the way to "0.50" and "12.50". A message at that point would scold someone who has made no mistake. So a field shows no message while the user types, until they have left it once with invalid text. After that, the message follows the text on every keystroke until the text is valid or empty. |
| Showing the tip percentage in the working line | It would help the people checking the figure, but it changes the exact text of all 14 calculation rows. It is kept as future story S-10. |
| Guessing what unusual input means, such as "12,50" or "10.999" | A guess can be wrong without the user noticing. One strict rule is easier to trust and to test. |
| Commas in displayed amounts | The fields reject commas. Any number on screen should be one that can be typed back in. |

## 4. Detailed Implementation

### Rules for whoever builds this

- Build the files in the order below. Each step can be tested before the next one starts.
- Use plain JavaScript modules. `package.json` has no dependencies of any kind.
- All code goes inside `src/`. Only `package.json` sits beside `README.md` at the top, so that `npm start` and `npm test` work from the project folder.
- Do not change any status in `docs/user-stories.md`. The author changes each one to Implemented after watching it pass by hand.
- Do not write claims in `README.md` about which browsers or systems were tested. The author fills those in.
- Leave `docs/`, `transcripts/` and `.gitignore` as they are.

### Final layout

```
README.md
package.json
.gitignore
docs/
src/
  server.js
  static-server.js
  public/
    index.html
    styles.css
    js/
      parse.js
      tip-source.js
      calculate.js
      describe.js
      messages.js
      app.js
  test/
    parse.test.js
    tip-source.test.js
    calculate.test.js
    messages.test.js
    server.test.js
transcripts/
```

`src/test/` holds test files only. Node runs every JavaScript file it finds in a folder named `test`, so a helper or data file placed there would be run as a test.

### Step 1. Remove the placeholder from `src/`

The assignment asks for a `src/` folder, and the template came with an empty one holding only `src/.gitkeep`. Keep the folder and put all the code in it. Delete `src/.gitkeep` once the folder holds real files.

### Step 2. `package.json`

Reason: gives the reviewer the two commands, `npm start` and `npm test`, and tells Node that `.js` files are modules. It sits at the top of the project, not in `src/`.

- `"name": "tip-and-bill-splitter"`, `"version": "1.0.0"`, `"private": true`
- `"type": "module"`
- `"engines": { "node": ">=20" }`
- `"scripts": { "start": "node src/server.js", "test": "node --test" }`
- No `dependencies` and no `devDependencies`.

The test script is a bare `node --test` with no path or pattern. Node searches the project folder and the folders inside it, and finds the files ending in `.test.js` under `src/test/` by itself. This form behaves the same on every Node version from 20 and in every shell, including on Windows.

### Step 3. `src/public/js/parse.js` and `src/test/parse.test.js`

Reason: one place that decides what counts as a valid number, so the rule is the same for every field and can be tested alone.

Exports three functions: `parseBill(text)`, `parseTip(text)` and `parsePeople(text)`. Each returns one of:

- `{ status: "empty" }`
- `{ status: "ok", value: wholeNumber }`
- `{ status: "error", kind: "format" }` or `{ status: "error", kind: "range" }`

Steps, in this order:

1. Remove whitespace from both ends of the text, exactly as JavaScript's `trim()` does. This covers spaces, tabs and non-breaking spaces. If nothing is left, the result is empty.
2. Check the format. For the bill and the tip: one or more of the digits 0 to 9, then optionally a point followed by one or two digits. For people: one or more of the digits 0 to 9 and nothing else. Anything else is a format error. Only the plain digits 0 to 9 count as digits.
3. Check the range. Remove leading zeros from the part before the point. If removing them leaves nothing, that part is zero. If that part is still longer than 6 digits for the bill, or 3 digits for the tip or people, it is a range error; this deals with very long numbers without converting them. Otherwise build the value and compare it with the limits in the table.

| Field | Value | Lowest | Highest |
|---|---|---|---|
| Bill | part before the point × 100, plus the decimals padded to two digits | 1 (0.01) | 99999999 (999999.99) |
| Tip | the same | 0 (0%) | 10000 (100%) |
| People | the digits as a whole number | 1 | 100 |

Examples: "45" is 4500, "45.5" is 4550, "007" is 700, "0.01" is 1, "000" is 0, and for people "007" is 7.

`src/test/parse.test.js` checks every value listed under S-6 in `docs/user-stories.md` for all three fields, with the outcome given there. It also checks an empty text, a text of spaces only, and a valid value with a tab before it and a non-breaking space after it.

### Step 4. `src/public/js/tip-source.js` and `src/test/tip-source.test.js`

Reason: the rule for where the tip comes from, kept out of the page code so it can be tested without a browser.

Exports `tipSource(customText, presetValue)`. `customText` is the text of the custom tip field. `presetValue` is the value of the selected preset as text, such as `"15"`, or `null` when no preset is selected. It returns the text that is to be parsed as the tip:

1. If `customText` contains anything other than whitespace, return `customText`.
2. Otherwise, if `presetValue` is not `null`, return `presetValue`.
3. Otherwise return an empty text.

`src/test/tip-source.test.js` checks each of these cases:

| `customText` | `presetValue` | Returns |
|---|---|---|
| `"12.5"` | `null` | `"12.5"` |
| `"12.5"` | `"15"` | `"12.5"` |
| `"abc"` | `null` | `"abc"` |
| empty | `"15"` | `"15"` |
| spaces only | `"15"` | `"15"` |
| empty | `null` | empty |
| spaces only | `null` | empty |

### Step 5. `src/public/js/calculate.js`

Reason: the money maths, kept apart from wording and from the page.

Exports `calculate(bill, rate, people)`, where all three are the whole numbers produced by `parse.js`. It returns `{ bill, tip, total, people, base, leftover }`, all whole numbers, using the four lines of arithmetic in section 2. Divide by subtracting the remainder first and then dividing, so that no fraction is ever produced.

### Step 6. `src/public/js/describe.js` and `src/test/calculate.test.js`

Reason: the exact words on screen, kept apart from the page so the 14 rows can be tested as text.

Exports `formatAmount(units)` and `describe(result)`.

`formatAmount` divides the whole number by 100, keeping the remainder separately, pads the remainder to two digits and joins the two with a point: 4550 becomes "45.50", 1 becomes "0.01". It uses no locale formatting, so no commas can appear.

`describe` takes the result of `calculate` and returns `{ tip, total, each, workingLine, personRows }`:

| Case | `each` | `workingLine` | `personRows` |
|---|---|---|---|
| One person | the total | "BILL + TIP tip = TOTAL" | empty list |
| Two or more people, nothing left over | the share | "BILL + TIP tip = TOTAL ÷ PEOPLE = SHARE each" | empty list |
| Something left over | `null` | "BILL + TIP tip = TOTAL ÷ PEOPLE = SHARE each, with LEFTOVER left over" | two rows |

When `each` is `null`, the page shows nothing beside the "Each person" label. It does not show the words "see Person rows"; those are a note in the tables of `docs/user-stories.md`.

When something is left over, the first row covers persons 1 to `leftover`, who pay the share plus 0.01. The second row covers the remaining persons, who pay the share. A row for one person reads "Person 3 pays 33.33". A row for several reads "Persons 1–2 pay 33.34".

Exact characters: single ordinary spaces between the parts; the division sign ÷ (U+00F7); an en dash (U+2013) between the two numbers in "Persons 1–2".

`src/test/calculate.test.js` does three things.

1. **The 14 calculation rows.** The test file holds its own copy of the 14 rows from `docs/user-stories.md`, as data inside the file. `docs/user-stories.md` is the authority: when a row changes there, the copy must be changed to match. For each row the test passes the typed text through `parse.js`, `calculate.js` and `describe.js`, and compares Tip, Total, the working line and the Person rows with the copy, character for character. Where the row gives an Each person figure, it compares that the same way. Where the row says "see Person rows", it checks that `each` is `null`. For each row with Person rows, it also checks that the amounts add up to the total.
2. **The other working lines.** It does the same for every working line quoted in the step-by-step checks and the small tables under S-2, S-4 and S-6.
3. **Shares always add up.** It takes every bill from 0.01 to 100.00 with a tip of 0, and the six bills from 999999.94 to 999999.99 with a tip of 100, which give the largest totals the app can reach. For each of these, and for every number of people from 1 to 100, it runs `calculate` and then `describe`. With Person rows, it reads the person numbers and the amounts back out of the two rows and checks that the rows cover persons 1 to the number of people with none missed or repeated, and that the amounts add up to the total. With no Person rows, it checks that the share times the number of people is the total.

### Step 7. `src/public/js/messages.js` and `src/test/messages.test.js`

Reason: the wording of the six messages and the rule for when one shows, in one place and testable without a browser.

Exports:

- `MESSAGES`: the six texts from the table in `docs/user-stories.md`, word for word, keyed by field (`bill`, `tip`, `people`) and kind (`format`, `range`).
- `nextFlag(flagged, event, status)`: returns whether the field is flagged after an event. `event` is `"input"` or `"leave"`. `status` is the status from `parse.js`.
  - If the status is `"ok"` or `"empty"`, the answer is not flagged.
  - If the status is `"error"` and the event is `"leave"`, the answer is flagged.
  - If the status is `"error"` and the event is `"input"`, the answer is whatever it was before.
- `messageFor(field, flagged, result)`: the message text if the field is flagged and the result is an error, otherwise an empty text.

`src/test/messages.test.js` checks the six texts, and replays the "Recovering from an error in the bill" check from S-6 step by step, comparing the message after each step.

### Step 8. `src/static-server.js`, `src/server.js` and `src/test/server.test.js`

Reason for two files: `static-server.js` holds a function the test can start on a port of its own choosing. `server.js` is the small program that `npm start` runs. Keeping them apart means the test never needs port 3000.

`static-server.js` exports `startServer({ port, tries })`. It resolves to `{ port, url, close }`.

- It serves files from `src/public/` only. It finds that folder from its own location, by turning `import.meta.url` into a path with `fileURLToPath` from `node:url`, never from the folder the command was run in. Do not use `import.meta.dirname`: it is missing from the first Node 20 releases.
- It answers `GET` and `HEAD`; any other method gets status 405.
- The path "/" means `index.html`. The query part of an address is ignored.
- A path that resolves to anywhere outside `src/public/`, to a folder, to a missing file, or that cannot be decoded gets status 404 with the text "Not found". The rule is simple: anything the server cannot serve from `src/public/` is "Not found". The server never stops because of a bad request.
- Content types: `.html` is `text/html; charset=utf-8`, `.css` is `text/css; charset=utf-8`, `.js` is `text/javascript; charset=utf-8`. Browsers refuse a module that is not labelled as JavaScript.
- Every answer carries `Cache-Control: no-store`, so the browser never shows an old copy of a file.
- It listens only on this computer's own loopback addresses, never on the network. Listening on the network would raise a firewall prompt on a clean Windows computer.
- Finding a port. A port is "not available" when listening fails because the port is in use (`EADDRINUSE`) or because the system does not permit it (`EACCES`, which Windows gives for ports it has reserved):

```
for each port from the first one, up to `tries` ports:
    listen on 127.0.0.1 at this port
        if the port is not available: go to the next port
    listen on ::1 at the same port
        if the port is not available: stop the first listener, go to the next port
        if it fails for any other reason: carry on with the first listener only
    done: this is the port
no port found: fail with an error
```

  Listening on both loopback addresses means "localhost" always reaches this server, even if another program holds the same port number on one of them.
- `port` in the answer is the port the server is really listening on, which can be higher than the one asked for. `url` is `http://localhost:` followed by that port. `close` stops every listener.

`server.js`:

1. If the Node version is older than 20, print "This app needs Node.js 20 or newer. You are running " followed by the version, and exit with code 1.
2. Only after that check has passed, load `static-server.js` with `import()` and call `startServer({ port: 3000, tries: 20 })`. `server.js` has no `import` lines at the top, because Node loads those before it runs anything, and an old Node could fail there before it printed the message. Use `.then()` on the `import()`, not `await` at the top level.
3. On success print two lines: "Tip and Bill Splitter is running at " followed by the address, then "Press Ctrl+C to stop."
4. If no port was found, print "No free port found between 3000 and 3019. Close a program that is using one of them and run npm start again." and exit with code 1. On any other failure, print that error's own message and exit with code 1. See "Defaults for the builder" for how the two are told apart.

`src/test/server.test.js` must pass whether or not port 3000 is free:

- It finds a port that is probably free by briefly listening on port 0 and reading the port it was given, then starts a first server asking for that port. Another program can take the port in between, so from here on the test uses the port that `startServer` returned, not the one it asked for.
- It checks that "/" returns status 200 as HTML, that `/js/app.js` is labelled as JavaScript, that a missing path returns 404, and that the raw path `/../server.js` returns 404. That file exists one folder above `src/public/`, so the check fails if the server ever reaches outside its folder. The last request is made with Node's `http` module, because `fetch` tidies such a path before sending it.
- It starts a second server asking for the first server's port, and checks that it reports a higher port and serves the page there.
- It makes its requests to `127.0.0.1` and closes both servers when it finishes, so that `npm test` ends by itself.

### Step 9. `src/public/index.html`

Reason: the one screen. It holds structure and start values only, no logic.

- Page language English, UTF-8, and a viewport setting so the page fits a phone. Title and main heading: "Tip and Bill Splitter".
- An empty icon declared in the page head (`data:,`), so the browser does not ask the server for an icon and log an error.
- No `<form>` element around the fields. Pressing Enter in a text field then does nothing, and the page cannot reload.
- Every field has `autocomplete="off"`.
- No field has `autofocus`. When the page loads, the cursor is in no field.

| Part | Details |
|---|---|
| Start notice | An element with id `start-notice`, directly under the heading, visible in the page itself. Text: "This page only works while the app is running. In the project folder, run npm start, then open the address it prints." `app.js` hides it as the first thing it does. |
| Bill | Label "Bill". Text field, id `bill`, numeric keypad hint `inputmode="decimal"`, empty. Message element id `bill-message`. |
| Tip presets | A group labelled "Tip" holding four native radio buttons, name `tip-preset`, values `0`, `10`, `15`, `20`, labels "0%", "10%", "15%", "20%". 15 is checked in the page itself. |
| Custom tip | Label "Custom tip (%)". Text field, id `tip-custom`, `inputmode="decimal"`, empty. Message element id `tip-message`. |
| People | Label "People (including you)". Text field, id `people`, `inputmode="numeric"`, value `1`. Message element id `people-message`. |
| Results | "Tip" with id `result-tip`, "Total" with id `result-total`, the working line with id `working-line`, "Each person" with id `result-each`, and a list with id `person-rows`. In the page itself the three figures hold an em dash (—, U+2014) and the working line and the list are hidden. |

The start notice is for someone who opens `index.html` by double-click. The browser then refuses to load `app.js`, so nothing hides the notice and it explains why the page does not respond. When the app is running, `app.js` loads and hides it.

The order of the fields in the page is bill, presets, custom tip, people, which gives the Tab order in S-2 with no extra work. Each message element sits directly under its own field, is tied to that field for screen readers, and is hidden while it is empty. The page loads `js/app.js` as a module.

### Step 10. `src/public/styles.css`

Reason: one simple layout for phone and computer.

- One column with a maximum width, centred, using the system font. No fonts or images are loaded from anywhere.
- Fields are as wide as the column and never wider than the window.
- The working line and the Person rows wrap onto more lines when they are long. With row 14 on screen in a window 320 pixels wide, nothing is cut off and the page does not scroll sideways.
- Messages and the start notice are visibly different from normal text and do not rely on colour alone.

### Step 11. `src/public/js/app.js`

Reason: the only file that touches the page. It contains no rules of its own; it calls the five pure files above. It has no automated test and is checked by hand, through the checks in `docs/user-stories.md`.

As the first thing it does, it hides the start notice.

It keeps three true-or-false flags, one each for the bill, the tip and the people, all false at the start. It keeps no result.

One function, `update`, does all the drawing:

1. Read the bill text, the custom tip text, the selected preset if any, and the people text.
2. Parse the bill and the people. Get the tip text from `tipSource(customText, presetValue)` and pass it through `parseTip`; a preset's value is parsed like typed text.
3. For each field, put `messageFor(...)` into its message element and hide the element if the text is empty.
4. If all three results are `"ok"`, run `calculate` and `describe` and write Tip, Total, the working line, and either the Each person figure or the Person rows. When there are Person rows, nothing is written beside "Each person". Otherwise show dashes: an em dash in Tip, Total and Each person, with the working line and the Person rows hidden.

Events:

| Event | What happens |
|---|---|
| Typing in the bill or the people field | Set that field's flag with `nextFlag(flag, "input", status)`, then `update`. |
| Typing in the custom tip field | Deselect every preset, set the tip flag the same way, then `update`. |
| Leaving the bill, custom tip or people field | Set that field's flag with `nextFlag(flag, "leave", status)`, then `update`. |
| Selecting a preset, by mouse or arrow key | Empty the custom tip field, set the tip flag to false, then `update`. |
| The page being shown, including after a reload or the Back button | Put every field back to the start state (bill empty, 15 selected, custom tip empty, people 1), set all flags to false, then `update`. It does not move the cursor into any field. |

The app never changes the text in a field the user has typed in, except to empty the custom tip when a preset is picked and to reset on page load. It stores nothing: no cookies and no browser storage.

### Step 12. `README.md`

Reason: the reviewer starts here. Fill in the template that is already there and keep all of its headings. Add three headings that the template does not have: "Live URL", "Safari note" and "Tested on".

- **Name:** Tip and Bill Splitter.
- **What it is and who it is for:** a short version of section 1, naming the Bill Organizer and the Solo Diner, and why this calculator was chosen: it is a problem everyone knows, it is small enough to finish in the time, and it is harder to get right than it looks, because of rounding and totals that do not divide evenly, so there is real work in the acceptance criteria.
- **Prerequisites:** Node.js 20 or newer, and a current version of Chrome, Edge, Firefox or Safari.
- **Install and start:** there is nothing to install. Run `npm start` in the project folder, then open the address printed in the terminal, normally `http://localhost:3000`. If port 3000 is taken, the app uses the next free port and prints it. Say that opening `src/public/index.html` by double-click does not work, and that the page then says so.
- **Live URL:** leave a clearly marked gap. The app is static, so the author may publish it if there is time, and adds the address then.
- **Run the tests:** `npm test`.
- **Safari note:** Safari on a Mac skips radio buttons when you press Tab; press Option+Tab to reach the tip presets.
- **Tested on:** leave a clearly marked gap for the author to list the browsers and the system they tested on.
- **Code changed by hand:** leave for the author.
- **Assumptions:**
  - One currency with no symbol and two decimal places.
  - The bill is the amount printed on it, including any tax and service charge, and the tip is calculated on that amount.
  - Even split only.
  - The number of people includes the person using the app, which is why the field is labelled "People (including you)".
  - A point is the only decimal separator. A phone set to a language that writes decimals with a comma may not offer a point key. The acceptance criteria describe keyboard use on a computer and make no claims about touch.
  - Limits of 999999.99 for the bill, 100 people and a 100% tip.
  - Nothing is stored.
  - The app runs on the reviewer's computer and listens only on that computer, so a phone cannot reach it. A phone can use the live URL if one is listed above.
  - The shares assume exact payment, such as a bank transfer or a card. Rounding for cash, in countries with no 0.01 coin, is out of scope.
  - Edge is expected to work because it shares its engine with Chrome, but it is listed under "Tested on" only if the author tested it.
- **Product documents:** add a link to `docs/design.md` beside the three that are already listed.

### Step 13. The four starting checks

Run these after everything is built, before the checks in `docs/user-stories.md`.

1. **A fresh copy starts with the network off.**
   - Given a computer with Node.js 20 or newer, a fresh copy of the project, no `npm install` and the network switched off,
   - when I run `npm start` in the project folder and open the printed address,
   - then the terminal shows an address, normally `http://localhost:3000`, the page is in the start state, the start notice is not showing, and the browser console shows no errors.
2. **The port is already in use.**
   - Given the app is already running from the first check,
   - when I run `npm start` in a second terminal,
   - then it prints a different address, and the app works at that address.
3. **The automated tests.**
   - Given the same fresh copy with the network off, whether or not the app is still running,
   - when I run `npm test` in the project folder,
   - then it reports zero failures, and the tests include the 14 calculation rows.
4. **The page opened without the app.**
   - Given the same fresh copy,
   - when I open `src/public/index.html` by double-click,
   - then the start notice shows, reading "This page only works while the app is running. In the project folder, run npm start, then open the address it prints.", and the results are dashes.

After these pass, the author runs the checks in `docs/user-stories.md` by hand: all of them in Chrome, then the presets check under S-2 and the "Two errors, the Enter key and reload" check under S-6 in Firefox and Safari.

## 5. Defaults for the builder

The author has agreed these choices. Use them where the steps above leave a detail open.

**Page**

- Events: "typing" is the `input` event, "leaving" a field is the `blur` event, and "the page being shown" is the `pageshow` event.
- Hide things with the `hidden` attribute: the start notice, an empty message, the working line and the Person rows.
- The tip presets are a `<fieldset>` with the `<legend>` "Tip".
- Each message element is linked to its field with `aria-describedby`.
- The presets are plain native radio buttons, not styled pills. The rounded shapes in the screen sketch in section 2 only mark where they sit.
- Typing a single space in the custom tip deselects the presets and gives dashes with no message. This follows from the rules and has no special case.

**Appearance**

- Keep it plain: a light background, dark text and a visible focus outline. No dark mode.
- A message has an icon or a "!" prefix, and a border, as well as a colour.

**Code**

- `personRows` is a list of plain strings, such as "Person 1 pays 33.34".
- `startServer` defaults to port 3000 and 20 tries when they are not given. `src/test/server.test.js` passes its own port and 2 tries.
- When `startServer` runs out of ports, it fails with an error whose `code` is `"NO_FREE_PORT"`. `server.js` prints the "No free port" message for that error only.
- If listening on 127.0.0.1 fails for any reason other than the port being not available, `startServer` fails with that error, and `server.js` prints its message and exits with code 1. A failure on ::1 for another reason still carries on with the first listener, as in step 8.

**Server answers**

- The 404 and 405 answers are plain text, `text/plain; charset=utf-8`. The 405 text is "Method not allowed".
- A file whose extension is not `.html`, `.css` or `.js` is "Not found".

**Tests**

- Where a criterion quotes only the end of a working line, such as `ends "24.84 each"`, the test checks that the line ends with that text.
- The 40-digit number is forty 9s.
