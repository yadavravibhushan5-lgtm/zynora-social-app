# ZYNORA — social app starter (v0.1)

A responsive front-end prototype for the ZYNORA social network concept. It runs in a browser and can be extended toward Android/iOS with a later mobile client.

## Run locally

1. Install Node.js 20 or newer.
2. Unzip this folder and open a terminal in it.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Included in this prototype

- Responsive social feed and navigation
- Create-post modal (in-memory state)
- Like buttons, search, sample stories and explore topics
- Demo chat interface and sample notifications
- Profile and follow button demo

## Important limitations

This is a **front-end prototype**, not a production social network. Posts and chat are local in-memory demo state and reset on refresh. There is no real authentication, server, database, media upload, moderation, push notification, encryption, calling, or multi-language translation yet. The language selector is only a UI placeholder. Do not use this prototype to collect real user data.

## Production work still required

- Backend/API and database (for example, PostgreSQL or Firebase)
- Secure authentication, account recovery, roles and access controls
- Cloud media storage, processing and delivery
- Real-time messaging and push notifications
- Reporting, blocking, moderation, privacy and safety controls
- Full internationalization and accessibility review
- Mobile builds, testing, privacy policy, terms and app-store release process

Suggested next step: choose and configure the backend, then connect signup/login and persistent user profiles before opening the service to real users.
