# SafeMinute Data Model

SafeMinute uses MongoDB for a flexible, session-oriented schema that can evolve as personalization grows.

## Collections

## `users`

Purpose:

- authentication
- profile and personalization settings

Key fields:

```json
{
  "_id": "ObjectId",
  "name": "Alex Johnson",
  "preferredName": "Alex",
  "email": "alex@example.com",
  "password": "hashed_password",
  "settings": {
    "preferredHomeMode": "balanced",
    "sleepFocusAtNight": true,
    "reducedMotion": false
  },
  "lastLoginAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Indexes:

- `email` unique index

## `anxietysessions`

Purpose:

- store each calm session
- store anxiety type and completed exercises
- store duration, feedback, and trend data

Key fields:

```json
{
  "_id": "ObjectId",
  "user": "ObjectId",
  "anxietyType": "panic",
  "initialNotes": "Optional note",
  "completedExercises": [
    {
      "method": "grounding",
      "startedAt": "Date",
      "completedAt": "Date",
      "durationSeconds": 120,
      "notes": {
        "responses": []
      }
    }
  ],
  "feedback": "better",
  "crisisEscalated": false,
  "durationSeconds": 120,
  "timeBucket": "night",
  "recommendationSnapshot": {
    "primaryMethod": "grounding",
    "secondaryMethod": "breathing",
    "route": "/pages/grounding.html?mode=panic"
  },
  "metadata": {
    "source": "calm-selection",
    "platform": "mobile"
  },
  "startedAt": "Date",
  "completedAt": "Date",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Indexes:

- `{ user: 1, createdAt: -1 }`
- `{ user: 1, anxietyType: 1, createdAt: -1 }`
- `{ user: 1, timeBucket: 1, createdAt: -1 }`
- `{ user: 1, "completedExercises.method": 1 }`

Why it scales:

- user-scoped indexes keep dashboard queries narrow
- each session is append-heavy and stateless, which is load-balancer friendly
- historical exercise data enables recommendation tuning without rewriting user records

## `trustedcontacts`

Purpose:

- store one or more safe contacts per user

Key fields:

```json
{
  "_id": "ObjectId",
  "user": "ObjectId",
  "name": "Sam Rivera",
  "relationship": "Friend",
  "phone": "+1 555-555-0199",
  "email": "sam@example.com",
  "preferredChannel": "text",
  "note": "Usually replies quickly.",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Indexes:

- `{ user: 1, createdAt: -1 }`

## Personalization strategy

Current version:

- weights past outcomes by session feedback
- favors methods that have helped the user more often
- uses time-of-day context for lower-stimulation night support

Future-ready extension ideas:

- add a dedicated `recommendation_events` collection for A/B testing
- stream anonymized aggregates into a warehouse for cohort analysis
- add materialized daily summary tables if the app moves to PostgreSQL later

## Privacy considerations

- password hashes are stored, never plaintext passwords
- JWTs remain stateless on the API side
- crisis keyword checks can trigger emergency UI routing without building a fake therapist persona
- avoid storing unnecessary free-text details if your privacy bar needs to be stricter later

