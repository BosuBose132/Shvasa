# Shvasa

SafeMinute is a mobile-first anxiety first-aid application built for immediate emotional support in 60 to 180 seconds. Instead of long-form meditation, it focuses on what the user is feeling right now and routes them into a short, personalized calming flow.

## Try the app 
https://shvasa-topaz.vercel.app/pages/dashboard.html

## What is included

- A professional landing page plus protected app experience
- JWT-based authentication with password hashing
- A "Calm Me Now" flow with eight anxiety-state entry points
- Guided breathing, grounding, thought-dump, trusted-contact, and feedback flows
- Personalized recommendations based on past session outcomes
- A progress dashboard with weekly activity, pattern hints, and recent history
- Crisis-support routing for self-harm or suicide language
- A scalable Express/MongoDB backend with validation, rate limiting, and connection pooling

## Tech stack

- Frontend: HTML, Tailwind CSS, vanilla JavaScript
- Backend: Node.js, Express.js, REST APIs
- Database: MongoDB with Mongoose
- Auth: JWT + bcrypt password hashing

## Project structure

```text
.
├── backend
│   ├── app.js
│   ├── server.js
│   ├── config
│   │   └── db.js
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── seed
│   ├── services
│   └── utils
├── docs
│   ├── api.md
│   ├── scaling.md
│   └── schema.md
├── frontend
│   ├── index.html
│   ├── css
│   ├── js
│   ├── pages
│   └── tailwind.config.js
└── package.json
```

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the environment file:

   ```bash
   cp backend/.env.example backend/.env
   ```

3. Add your MongoDB connection string and a strong `JWT_SECRET` to `backend/.env`.

4. Start the app:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5001](http://localhost:5001)

## Helpful scripts

```bash
npm run dev
npm run start
npm run seed
npm run build:css
npm run watch:css
```

## Preview deployment on Vercel

This project can be deployed on Vercel as:

- static frontend files from `public/`
- serverless API routes from `api/health.js`, `api/auth/[route].js`, and explicit session/contact/progress route files sized to stay within Vercel Hobby limits
- custom Vercel config from `vercel.json`

1. Build the frontend assets:

   ```bash
   npm run build:deploy
   ```

2. Add these Vercel environment variables:

   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `DB_MAX_POOL_SIZE`
   - `DB_MIN_POOL_SIZE`
   - `BCRYPT_SALT_ROUNDS`
   - `TRUST_PROXY=1`
   - `NODE_ENV=production`

3. Deploy a preview from the project root:

   ```bash
   vercel deploy -y
   ```

For preview deployments, you can leave `CLIENT_URL` unset so the app is not pinned to a single preview domain. Set it later when you promote a stable production domain.

## Notes on the frontend styling setup

- The UI already uses Tailwind utility classes across the HTML pages.
- The starter is wired for quick local use and includes a Tailwind CDN script in the pages.
- A local Tailwind config and CSS pipeline are included so you can move to a self-hosted production bundle with `npm run build:css`.

## Seed data

Run:

```bash
npm run seed
```

This creates:

- Demo user: `demo@safeminute.app`
- Demo password: `CalmMode1`
- Sample session history
- One trusted contact

## Core app flow

1. User signs up or logs in.
2. User taps `Calm Me Now`.
3. User chooses a current anxiety state.
4. Backend creates a session and returns a personalized route.
5. User completes one or more calming exercises.
6. User submits feedback: `better`, `same`, or `worse`.
7. Dashboard updates personalized guidance and progress trends.

## Documentation

- API reference: [docs/api.md](/Users/bosubose/Shvasa/docs/api.md)
- Data model and indexes: [docs/schema.md](/Users/bosubose/Shvasa/docs/schema.md)
- Scaling, deployment, security, and roadmap: [docs/scaling.md](/Users/bosubose/Shvasa/docs/scaling.md)

## Local deployment path

- Run the Express app behind Nginx, Caddy, or a managed load balancer.
- Host MongoDB on Atlas or another managed cluster with backups enabled.
- Replace the Tailwind CDN dependency with a compiled local CSS bundle before production.
- Add Redis for shared caching and burst smoothing when you move to multiple app instances.
