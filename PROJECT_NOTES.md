# Idea Board: project notes

## What the app is for
A simple place to write down ideas, mark them as done, and keep one clear list of what to work on next.
Used by individuals planning personal or side projects.

## Main screens
- **Home** (`/`): intro text, a button to the Ideas page, and three short feature cards.
- **Ideas** (`/#/ideas`): a form to add an idea, a list with a checkbox to mark each idea done, and a Remove button.

## API endpoints
None yet. The app does not call the backend.

## Screens that work without saving (trial)
- **Ideas**: adding, ticking and removing ideas only changes the list on the page. Changes are lost when the page reloads.
  Shows the label "Not saved yet: upgrade to keep your changes". After upgrading, switch these actions to real saving
  (backend endpoints plus the database).

## Decisions
- First version uses sample ideas as starting content.
- Routing uses HashRouter, so each page has its own address.
- Ticket Triage was started and then removed at the user's request; the next app design is to be decided by the user.
