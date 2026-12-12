 ▐▛███▛█   Claude Code v2.1.345
▝▜██████▀  Fable 5.2 · Claude Ultra
 ▝▝   ▝▝   ~/workspace/tests/knowledgecity


❯ Review @Take-Home_Assignment_Calculator_Web_App_Built_with_AI.docx . Give me  
  an overview of what it asks for and what it will grade me on.                 

  Thought for 1s, ran 1 shell command (ctrl+o to expand)

⏺ This is a take-home from KnowledgeCity's Technology Division: build a
  calculator web app using an AI coding tool, and submit the code, the full AI
  session transcript, and three product documents. They suggest 2 to 4 hours and
  say a small, working, well-specified app beats a large one that doesn't work.

  What it asks for

  The app
  - A calculator that runs in current Chrome, Edge, Firefox or Safari. The type
    is your choice (arithmetic, scientific, mortgage, tip splitter, etc.), and
    you must state who it is for and why in the README.
  - A reviewer must be able to start it locally from your README with no paid
    accounts, API keys or cloud services. A live URL is welcome as an extra, not
    a substitute.
  - Any language or framework is fine.
  - Invalid input and error cases (such as division by zero) must show a clear
    message, never a crash or a wrong result.
  - The AI tool writes the code and you direct it. Any code you change by hand
    must be listed in the README.

  The README (in the root folder) must cover:
  - what the app is and who it is for
  - prerequisites
  - exact install and start commands
  - how to run tests, if any
  - which AI tool and model you used
  - hand-made code changes
  - assumptions you made

  The transcript
  - The full, unedited export of every session with the AI tool, from first
    prompt to last response; a summary does not count.
  - Remove passwords, keys and tokens, and change nothing else.
  - They say it matters as much as the code.

  Three product documents, written in this order because each builds on the
  last:

  ┌────────────┬────────────┬───────────────────────────────────────────────┐
  │  Document  │  Answers   │                Required format                │
  ├────────────┼────────────┼───────────────────────────────────────────────┤
  │            │ Who uses   │ "A [role] is [who and their situation]. They  │
  │ App Roles  │ the app    │ can [what they do]. They must never [what the │
  │            │            │  app prevents]."                              │
  ├────────────┼────────────┼───────────────────────────────────────────────┤
  │ Jobs To Be │ Why they   │ "When [situation], I want to [motivation], so │
  │  Done      │ use it     │  I can [outcome]." Each job names its role.   │
  ├────────────┼────────────┼───────────────────────────────────────────────┤
  │ User       │ How the    │ "As a [role], I want [capability], so that    │
  │ Stories    │ app helps  │ [benefit]." Each story names its job and has  │
  │            │            │ acceptance criteria and a status.             │
  └────────────┴────────────┴───────────────────────────────────────────────┘

  - Jobs: they must not mention your app or its features. If a job can't be
    written without naming a button or screen, it is a feature, not a job.
  - Acceptance criteria: preferably "Given / when / then". They should cover the
    normal case plus invalid input, boundary values, very large or small
    numbers, and what happens when the user carries on after a result or an
    error.
  - Status: each story is marked Implemented or Not implemented. Every
    Implemented story must work exactly as its criteria describe.

  Packaging and sending
  - Use this layout: firstname-lastname-calculator/ containing README.md, src/,
    docs/ (the three documents) and transcripts/. Leave out node_modules, build
    output and the like.
  - Share it as a link (Google Drive folder or a Git repository open to anyone
    with the link), not a zip attachment.
  - Email the HR contact by their deadline with the subject Take-home 
    assignment: [role], [full name].
  - The email must include the link, the live URL if any, the AI tools and
    models used, and roughly how long you spent.
  - Do this now: reply to confirm receipt and say when you expect to submit.
    This is graded.

  What you will be graded on

  1. It works. They follow your README on a clean computer and use the app by
     hand as one of your users would. Automated tests are welcome but don't
     replace this.
  2. Product thinking. Roles describe real people with different needs, jobs are
     free of solutions, every story traces to a job, and criteria are testable
     and cover errors and edge cases.
  3. Working with AI. From the transcript: how you framed the problem, what
     context you gave, how you checked the output, and which mistakes you caught
     and fixed.
  4. Accuracy. The documents and README describe what was actually built. A
     story honestly marked Not implemented counts for more than an overstated
     claim.
  5. Delivery and communication. You said when to expect the submission,
     delivered by then, and the package is easy to review.

  There is also a follow-up conversation where you walk through the submission
  and explain your decisions, including anything AI helped write in the
  documents.

  Things that are easy to miss

  - This session is likely part of your transcript. If you build the app with
    me, every prompt you type is submitted verbatim and reviewed.
  - Open questions are graded too. You can ask HR or make a reasonable
    assumption and record it in the README.
  - Traceability is strict. A story that serves no job doesn't belong in the
    list, and every job must name a role.

❯ Create the directory structure and files for packaging.                       
  We need to first make a decision on which calculator to make. Give me some    
  options of which calculators we can build. We don't need to build something   
  too complex. It needs to cover all cases required for this assignment.        

  Thought for 18s, ran 1 shell command (ctrl+o to expand)

⏺ Write(ameer-hamza-calculator/README.md)
  ⎿  Wrote 44 lines to ameer-hamza-calculator/README.md
      1 # TODO: App name
      2 
      3 ## What it is and who it is for
      4 
      5 TODO: Which calculator this is, who it is for, what problem it so
        lves, and why this one was chosen.
      6 
      7 ## Prerequisites
      8 
      9 TODO: For example, Node.js 20 and a current version of Chrome, Ed
     … +36 lines (ctrl+o to expand)

⏺ Write(ameer-hamza-calculator/docs/app-roles.md)
  ⎿  Wrote 9 lines to ameer-hamza-calculator/docs/app-roles.md
      1 # App Roles
      2 
      3 Format: "A [role] is [who this person is and their situation]. Th
        ey can [what they see and do in the app]. They must never [what t
        he app must prevent]", where the last part applies.
      4 
      5 Each role describes a real kind of person and how their needs dif
        fer from the other roles.
      6 
      7 ## TODO: Role name
     … +2 lines (ctrl+o to expand)

⏺ Write(ameer-hamza-calculator/docs/jobs-to-be-done.md)
  ⎿  Wrote 9 lines to ameer-hamza-calculator/docs/jobs-to-be-done.md
      1 # Jobs To Be Done
      2 
      3 Format: "When [situation], I want to [motivation], so I can [expe
        cted outcome]."
      4 
      5 Each job names the role it belongs to. A job exists whether or no
        t the app does, so it never mentions the app, a button or a scree
        n.
      6 
      7 ## J-1 (TODO: Role name)
     … +2 lines (ctrl+o to expand)

⏺ Write(ameer-hamza-calculator/docs/user-stories.md)
  ⎿  Wrote 16 lines to ameer-hamza-calculator/docs/user-stories.md
      1 # User Stories with Acceptance Criteria
      2 
      3 Format: "As a [role], I want [capability], so that [benefit]."
      4 
      5 Each story names the job it serves and has acceptance criteria an
        d a status (Implemented or Not implemented, based on what the app
         does today).
      6 
      7 Acceptance criteria cover the normal case and the cases where thi
        ngs go wrong: invalid input, boundary values, very large or very
     … +10 lines (ctrl+o to expand)

⏺ The package skeleton is in place, and my recommendation for the calculator is
  a tip and bill splitter.

  Package

  I named the folder ameer-hamza-calculator, guessing your name from your
  account username; tell me if it should be different.

  ameer-hamza-calculator/
    .gitignore
    README.md                 required sections, TODO placeholders
    src/                      empty
    docs/
      app-roles.md            required format, placeholder entry
      jobs-to-be-done.md      required format, placeholder entry
      user-stories.md         required format, placeholder entry
    transcripts/              empty

  - Transcript: I left transcripts/ empty rather than creating a placeholder
    session-01.md, because that file must be the untouched /export output.
  - README: I filled in the AI tool and model (Claude Code, Claude Fable 5.2);
    everything else waits on the calculator choice.

  Calculator options

  Option: Tip and bill splitter (recommended)
  Who it is for: Someone paying a shared restaurant bill
  Error and edge cases it gives you: Zero or negative people (a real division
    by zero), non-numeric or negative amounts, cents that don't divide evenly
    (100 ÷ 3), very large bills, editing a field after a result or an error
  Build risk: Low
  ────────────────────────────────────────
  Option: Loan payment calculator
  Who it is for: Someone deciding whether they can afford a loan
  Error and edge cases it gives you: 0% interest (division by zero inside the
    formula), zero or huge term, very large principal, negative rate
  Build risk: Low to medium
  ────────────────────────────────────────
  Option: Basic arithmetic calculator
  Who it is for: Anyone doing quick sums
  Error and edge cases it gives you: Division by zero, 0.1 + 0.2 precision,
    overflow, chained operators, repeated equals, typing after a result or an
    error
  Build risk: Medium
  ────────────────────────────────────────
  Option: Discount and sales tax calculator
  Who it is for: A shopper checking a final price
  Error and edge cases it gives you: Discount over 100%, negative price,
    rounding to cents
  Build risk: Low

  Why the bill splitter:
  - Easy to verify: a reviewer can check every result with mental arithmetic.
  - Natural jobs: "settle a shared bill fairly" is a need that exists without
    the app, which is what the Jobs document is graded on.
  - Covers the required cases: division by zero, invalid input, boundary values
    and large numbers all arise naturally, and the uneven-cents case makes a
    strong acceptance criterion.
  - Small scope: one screen and a few inputs.

  Why not the others:
  - Loan payment: this is the close second. The jobs are just as strong and the
    0% interest case is a good catch, but reviewers can't verify an amortization
    figure by hand.
  - Basic arithmetic: it matches the assignment's wording most literally, but
    the keypad state logic is where bugs hide, and "anyone doing sums" makes a
    weak role.
  - Discount and tax: it works, but has the thinnest set of edge cases.

  Which one do you want to build?

❯ Let's go with the tip and bill splitter. It has enough cases to cover our     
  assignment. Also, I understand and have context of it. I'd rather build       
  something that I understand than something that I don't.                      
                                                                                
  Give me a brief description of this calculator as if you were to describe it  
  to someone who's hearing about it the first time.                             

⏺ The tip and bill splitter is a one-screen web app for the moment a restaurant
  bill lands on a shared table and someone has to work out what each person
  owes.

  You enter three things:
  - Bill amount: the total on the receipt.
  - Tip: a percentage, picked from common presets or typed in.
  - Number of people: how many are splitting it.

  It shows three results, updating as you type:
  - Tip amount: what the tip comes to in money.
  - Total: the bill plus the tip.
  - Each person pays: the total divided evenly.

  Two things make it more than a division:
  - Uneven cents: 100.00 split three ways is 33.33 each, which leaves a cent
    unaccounted for. The app says so and shows who covers it, so the shares
    always add up to the total.
  - Bad input: zero people, a negative bill or letters in a number field each
    get a plain message saying what to fix. The app never shows a wrong number
    or a blank result, and correcting the field brings the result straight back.

  It is for the person at the table who ends up doing the maths: they want a
  figure everyone trusts, quickly, without an awkward recount.

  The preset tip buttons and the "one person covers the extra cent" rule are my
  proposals; both are choices you can change before we write the roles, jobs and
  stories.

❯ Describe it as following                                                      
                                                                                
  1. What it is                                                                 
  2. who is it for?                                                             
  3. what problem it solves                                                     
  4. Constraints                                                                

  Thought for 2s (ctrl+o to expand)

⏺ 1. What it is

  A one-screen web app that takes a restaurant bill, a tip percentage and a
  number of people, and shows the tip amount, the total, and what each person
  pays. Results update as you type.

  2. Who it is for

  The person at a shared table who ends up working out the bill: a friend at a
  group dinner, a colleague at a team lunch, a flatmate splitting a takeaway.
  They are usually on their phone, in a hurry, with other people waiting on the
  answer.

  3. What problem it solves

  Splitting a bill by hand is slow and easy to get wrong, and mistakes are
  awkward because they involve other people's money. Three things go wrong in
  particular:

  - The tip: working out a percentage in your head, then adding it before
    dividing.
  - Uneven cents: 100.00 split three ways is 33.33 each, which leaves the table
    a cent short. The app shows who covers it, so the shares always add up to
    the total.
  - Trust: everyone wants to see how the figure was reached, so the app shows
    tip, total and per-person share together.

  4. Constraints

  From the assignment
  - Runs in current Chrome, Edge, Firefox and Safari.
  - Starts locally from the README with no paid accounts, API keys or cloud
    services.
  - Invalid input gives a clear message, never a crash or a wrong result.
  - Every story marked Implemented works exactly as its acceptance criteria say.

  Scope I'm proposing
  - Even split only: no itemised "who ordered what" splitting.
  - One currency, two decimal places: no currency conversion.
  - No accounts and no saved history: nothing is stored, and it works offline
    once loaded.
  - Sensible limits: the bill must be greater than zero, people must be a whole
    number of at least 1, and the tip cannot be negative. I'd also set upper
    limits on each so very large numbers get a message, not a broken layout.
  - No backend: plain HTML, CSS and JavaScript, so the reviewer needs only a
    browser to start it.

  The scope items are my suggestions, not requirements; itemised splitting and
  saved history would make good "Not implemented" stories.