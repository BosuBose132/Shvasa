# SafeMinute API

Base URL: `/api`

All authenticated endpoints expect:

```http
Authorization: Bearer <jwt>
Content-Type: application/json
```

## Health

### `GET /health`

Returns API status and uptime.

## Authentication

### `POST /auth/register`

Create a user account.

Request body:

```json
{
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "password": "CalmMode1"
}
```

Response:

```json
{
  "message": "Account created successfully.",
  "token": "jwt",
  "user": {
    "id": "user_id",
    "name": "Alex Johnson",
    "preferredName": "Alex",
    "email": "alex@example.com",
    "settings": {
      "preferredHomeMode": "balanced",
      "sleepFocusAtNight": true,
      "reducedMotion": false
    }
  }
}
```

### `POST /auth/login`

Authenticate a user and return a JWT.

Request body:

```json
{
  "email": "alex@example.com",
  "password": "CalmMode1"
}
```

### `POST /auth/logout`

Authenticated endpoint. Returns a success message. The client clears the JWT locally.

### `GET /auth/me`

Authenticated endpoint. Returns the current user profile.

### `PUT /auth/me`

Authenticated endpoint. Update profile and settings.

Request body:

```json
{
  "name": "Alex Johnson",
  "preferredName": "Alex",
  "settings": {
    "preferredHomeMode": "grounding",
    "sleepFocusAtNight": true,
    "reducedMotion": false
  }
}
```

## Anxiety sessions

### `POST /sessions`

Create a new calm session and receive a personalized recommendation.

Request body:

```json
{
  "anxietyType": "panic",
  "initialNotes": "Optional note",
  "metadata": {
    "source": "calm-selection",
    "platform": "mobile"
  }
}
```

Response:

```json
{
  "message": "Calm session started.",
  "session": {
    "id": "session_id",
    "anxietyType": "panic",
    "completedExercises": [],
    "crisisEscalated": false
  },
  "recommendation": {
    "anxietyType": "panic",
    "primaryMethod": {
      "key": "grounding",
      "label": "5-4-3-2-1 grounding",
      "route": "/pages/grounding.html"
    },
    "secondaryMethod": {
      "key": "breathing",
      "label": "Guided breathing",
      "route": "/pages/breathing.html"
    },
    "route": "/pages/grounding.html?mode=panic",
    "supportiveCopy": "You only need to get through the next minute. We'll keep this simple.",
    "reasons": ["..."]
  }
}
```

### `PATCH /sessions/:sessionId/type`

Save or update the selected anxiety type.

Request body:

```json
{
  "anxietyType": "overthinking"
}
```

### `PATCH /sessions/:sessionId/exercises`

Save a completed exercise.

Request body:

```json
{
  "method": "thought-dump",
  "durationSeconds": 90,
  "notes": {
    "thoughtDump": "My mind is looping on tomorrow's meeting",
    "controlFocus": "I can prep the first three talking points",
    "nextStep": "Draft the opening"
  }
}
```

Allowed `method` values:

- `breathing`
- `grounding`
- `thought-dump`
- `task-reset`
- `support-message`
- `contact-message`
- `safe-space`
- `sleep-reset`

### `PATCH /sessions/:sessionId/feedback`

Save feedback for the session.

Request body:

```json
{
  "feedback": "better"
}
```

### `GET /sessions/recommendation`

Get a fresh personalized recommendation.

Optional query param:

- `anxietyType`

Example:

```http
GET /api/sessions/recommendation?anxietyType=work_stress
```

## Trusted contacts

### `GET /contacts`

Get all trusted contacts for the current user.

### `POST /contacts`

Create a trusted contact.

Request body:

```json
{
  "name": "Sam Rivera",
  "relationship": "Friend",
  "phone": "+1 555-555-0199",
  "email": "sam@example.com",
  "preferredChannel": "text",
  "note": "Usually replies quickly."
}
```

### `DELETE /contacts/:contactId`

Delete a trusted contact.

## Progress

### `GET /progress/dashboard`

Get personalized dashboard data:

- total calm sessions completed
- most common anxiety trigger
- most effective calming method
- time of day anxiety happens most often
- weekly activity chart
- recent session history
- pattern hints

Sample response:

```json
{
  "summary": {
    "totalCalmSessions": 12,
    "mostCommonTriggerKey": "panic",
    "mostCommonTrigger": "I feel panic",
    "mostEffectiveMethod": "5-4-3-2-1 grounding",
    "timeOfDayKey": "night",
    "timeOfDay": "night"
  },
  "weeklyProgress": [
    { "label": "Thu", "count": 1 },
    { "label": "Fri", "count": 0 }
  ],
  "recentSessions": [],
  "patternHints": []
}
```

## Validation and rate limiting

- Auth endpoints are rate-limited.
- Write-heavy session/contact endpoints are rate-limited.
- Request bodies are validated with `express-validator`.
- All error responses use JSON with a top-level `message`.

