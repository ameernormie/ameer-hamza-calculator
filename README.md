# Tip and Bill Splitter

## What it is and who it is for

A small web app that takes a bill, a tip percentage and the number of people,
and shows the tip, the total, what each person pays and the working behind it.

It is for two kinds of person:

- The **Bill Organizer**, who pays the whole bill for a group and then collects
  a share from everyone else. They need shares that add up to exactly what they
  paid, even when the total does not divide evenly, and working they can show to
  the table before anyone pays.
- The **Solo Diner**, who is paying their own bill and just wants the tip and
  the total, without working out a percentage in their head.

If something typed is not a valid number, the app says so plainly and shows no
result — never a guess, and never an old figure left over from input that has
since changed.

This calculator was chosen because it is a problem everyone knows, it is small
enough to finish in the time, and it is harder to get right than it looks: the
tip is a percentage that has to be added before dividing, and many totals do not
divide evenly, so the shares can come up short. Getting rounding and uneven
totals right is real work, which is where the acceptance criteria live.

## Prerequisites

- Node.js 20 or newer.
- A current version of Chrome, Edge, Firefox or Safari.

## Install and start

There is nothing to install: the app uses only what is built into Node, with no
dependencies.

```sh
npm start
```

Then open the address printed in the terminal, normally `http://localhost:3000`.
If port 3000 is taken, the app uses the next free port and prints that address
instead.

Opening `src/public/index.html` by double-click does not work: browsers refuse
to load JavaScript modules from a file on disk. The page itself says so, and
tells you to run `npm start`.

## Live URL

The app is also running at <https://ameer-hamza-calculator.vercel.app/>.

This is the same `src/public/` folder, published as a static site on Vercel
(`vercel.json` holds the settings). It is offered in addition to running the app
yourself with `npm start`, not instead of it.

## Run the tests

```sh
npm test
```

## Safari note

Safari on a Mac skips radio buttons when you press Tab. To reach the tip
presets, press Option+Tab. This is Safari's own default setting, not a fault in
the app.

## Tested on

Tested by hand on macOS, in current versions of:

- Chrome
- Safari
- Firefox

Edge was not tested by hand (see Assumptions).

## AI tool and model

- Tool: Claude Code
- Model: Claude Fable 5.2 (`claude-fable-5-2`)

## Code changed by hand

None. All code was written by the AI tool.

## Assumptions

- One currency with no symbol and two decimal places.
- The bill is the amount printed on it, including any tax and service charge,
  and the tip is calculated on that amount.
- Even split only.
- The number of people includes the person using the app, which is why the
  field is labelled "People (including you)".
- A point is the only decimal separator. A phone set to a language that writes
  decimals with a comma may not offer a point key. The acceptance criteria
  describe keyboard use on a computer and make no claims about touch.
- Limits of 999999.99 for the bill, 100 people and a 100% tip.
- Nothing is stored.
- The app runs on the reviewer's computer and listens only on that computer, so
  a phone cannot reach it. A phone can use the live URL if one is listed above.
- The shares assume exact payment, such as a bank transfer or a card. Rounding
  for cash, in countries with no 0.01 coin, is out of scope.
- Edge is expected to work because it shares its engine with Chrome, but it is
  listed under "Tested on" only if the author tested it.

## Product documents

- [App Roles](docs/app-roles.md)
- [Jobs To Be Done](docs/jobs-to-be-done.md)
- [User Stories with Acceptance Criteria](docs/user-stories.md)
- [Design](docs/design.md)

## Session transcripts

Full, unedited exports are in [transcripts/](transcripts/).
