# Weather Risk Intelligence Agent: project notes

## What the app is for
A chat agent that helps logistics analysts see which of 12 fixed US hubs are most exposed to weather disruption
(winter, hurricane, flood, heat, severe storm). Code computes all scores; the AI only picks tools and explains results.
Scope: 12 fixed hubs, US only, 7-day forecast limit, no facility-level or loss modelling.

## Main screens
- **Home** (`/`): intro text. Other screens are coming: Login, Chat, Risk map, and Admin (Dashboard, FinOps, Evals).

## API endpoints
None yet.

## The 12 hubs
Seattle, Denver, Dallas, Houston (coastal), Miami (coastal), Atlanta, Chicago, Minneapolis, Detroit, Kansas City,
New York (coastal), Phoenix. Each hub shows as "<City> Hub".

## Decisions
- Replaces the Idea Board app (removed).
- C# / ASP.NET backend and React frontend, because this workspace runs on them.
- Scores are 0-100 from fixed, documented thresholds (independent of the hub set), not probabilities.
  Proposed bands, waiting for approval: low below 25, moderate 25 to under 50, high 50 to under 75, severe 75 and up.
- Two score families: EXPOSURE (10 years of history + FEMA NRI, used for ranking) and CURRENT RISK (7-day forecast + NWS alerts, used for alerts).
- Data: FEMA NRI snapshot (county level, covers all 12 hub counties) and bundled 10-year history, with clearly labelled demo
  forecast and alerts. The UI and answers show a "demo data" badge. The 10-year history file has not arrived yet.
- Live weather calls are behind interfaces so they can be enabled later. From this workspace, Open-Meteo, NWS and FEMA did not connect in a test.
- Alerts: checked when someone opens the app, at most once a day. Fire when CURRENT RISK moves by 5 points or more, or changes band.
  Cooldown per hub and hazard (not yet built).
- Webhook recompute endpoint with a secret the app generates and shows once on the Admin page (not yet built).
- Login: two demo accounts. `analyst` sees their own conversations; `admin` sees everything and the Admin pages (not yet built).
- LLM: Gemini is built in and is the main model. Anthropic and OpenAI need keys added under Integrations before they can act as a fallback.
- Every answer states confidence, assumptions and limitations.
- Routing uses HashRouter, so each page has its own address.

## Database
Tables are created on start (in the background), and the 12 hubs are inserted or updated each start:
hubs, users, conversations, messages, risk_scores, alerts, traces, api_cache, eval_runs, token_usage, app_secrets.
When the monthly database limit is used up, visitors see the "resting" message instead of an error.
