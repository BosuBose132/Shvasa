# Scaling, Security, Deployment, and Roadmap

## Deployment suggestions

Recommended production layout:

1. Put the Express app behind Nginx, Caddy, AWS ALB, Cloudflare, or another load balancer.
2. Run multiple stateless Node.js instances.
3. Use a managed MongoDB cluster with backups and monitoring.
4. Move from Tailwind CDN to a compiled static CSS bundle.
5. Serve static frontend assets through a CDN.
6. Add Redis for shared caching, rate-limit state, and burst smoothing.

## Handling 10,000 concurrent users

Recommended plan:

1. Keep authentication stateless with JWTs so any app instance can serve any request.
2. Cache dashboard and recommendation reads in Redis with short TTLs.
3. Use MongoDB connection pooling and tune pool sizes per container.
4. Limit synchronous work on session writes and keep API responses small.
5. Offload analytics-heavy workloads to background jobs or pre-aggregated daily summaries.
6. Put static HTML, JS, and CSS behind a CDN to reduce app-server pressure.
7. Use autoscaling based on CPU, latency, and request queue depth.
8. Add request tracing and error monitoring before real launch traffic.

Suggested production upgrades:

- Redis-backed `express-rate-limit` store
- background worker for analytics rollups
- API compression and ETag support
- edge caching for public pages
- read replicas or sharded clusters if session volume becomes very large

## Performance decisions already in the starter

- indexed user-scoped session queries
- MongoDB pooling in the connection config
- short-lived in-memory cache for dashboard and recommendation responses
- compressed HTTP responses
- lean dashboard payloads
- minimal frontend framework overhead

## Security best practices

Already implemented:

- bcrypt password hashing
- JWT auth
- `helmet` security headers
- request validation with `express-validator`
- login and write rate limiting
- Mongo sanitization for request bodies

Recommended before production:

1. Rotate secrets through a secrets manager.
2. Move JWT storage from `localStorage` to secure HTTP-only cookies if you want stronger XSS resilience.
3. Add CSRF protection if you switch to cookie-based auth.
4. Add structured audit logs for auth events and sensitive data changes.
5. Encrypt database backups and enable point-in-time recovery.
6. Add Sentry or another error-monitoring platform.
7. Run dependency scanning in CI.
8. Add content security policy headers and remove the Tailwind CDN dependency.

## Reliability and observability

Add these before launch:

- health checks for the load balancer
- uptime monitoring
- log aggregation
- p95 and p99 latency dashboards
- alerting for auth failures, 5xx spikes, and DB saturation

## Future roadmap

Near-term:

- multi-language support
- daily check-in reminders
- richer progress visualizations
- saved coping plans per trigger
- exportable session history

Medium-term:

- Web Push or mobile notifications
- clinician-shareable progress summaries
- more nuanced personalization with opt-in behavioral learning
- accessibility modes for neurodivergent users and sensory sensitivity
- offline-first support for core calming flows

Long-term:

- native mobile shell with shared API
- wearable integration for heart-rate-triggered calm suggestions
- crisis-plan builder with emergency contacts and custom steps
- optional human-coach escalation pathways

## Ethical guardrails

- keep guidance supportive and non-medical
- never present the app as therapy
- escalate clearly to crisis resources when self-harm or suicide language appears
- give users control over what gets stored and surfaced in progress history

