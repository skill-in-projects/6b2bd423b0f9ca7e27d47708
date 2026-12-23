# Idea Board: project notes

## What the app is for
A simple place to write down ideas, mark them as done, and keep one clear list of what to work on next.
Used by individuals planning personal or side projects.
Also has a Ticket Triage page: paste customer messages, one per line, and each one is sorted by topic and urgency and saved.

## Main screens
- **Home** (`/`): intro text, a button to the Ideas page, and three short feature cards.
- **Ideas** (`/#/ideas`): a form to add an idea, a list with a checkbox to mark each idea done, and a Remove button.
- **Ticket Triage** (`/#/tickets`): a box to paste messages (one per line) and a "Sort and save" button. Below it, a table of
  saved tickets with Message, Topic and Urgency, and two filters (Topic, Urgency).

## API endpoints
- `GET /api/tickets`: saved tickets, newest first (up to 200).
- `POST /api/tickets/triage`: body `{ "messages": ["..."] }` (1 to 20 messages, each up to 2000 characters). Gemini sorts all
  messages in one call; the results are saved to the `public.tickets` table. Answers `status: "ok"` with the saved tickets, or
  `status: "unavailable"` with a message when sorting is not possible (nothing is saved).
- Topics: Billing, Technical problem, Account, Question, Feedback, Other. Urgencies: Low, Medium, High.

## Screens that work without saving (trial)
- **Ideas**: adding, ticking and removing ideas only changes the list on the page. Changes are lost when the page reloads.
  Shows the label "Not saved yet: upgrade to keep your changes". After upgrading, switch these actions to real saving
  (backend endpoints plus the database).

## Decisions
- First version uses sample ideas as starting content.
- Routing uses HashRouter, so each page has its own address.
- Ticket Triage was added to the Idea Board app as a second page (not a separate app).
- Ticket Triage saves a ticket only after the sorting works, so a failed sort never leaves half-saved tickets.
