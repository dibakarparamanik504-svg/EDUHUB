# EDUHUB — Architecture decisions

## Selected architecture

Start with a modular monolith: one Django REST API, separated by domain modules (`accounts`, `learning`, `ai_services`, `intelligence`, `storage`). This minimizes deployment and operational complexity for an early-stage student project. Extract high-load AI or document-processing workers only when measured load justifies it.

## Request flow

```mermaid
flowchart LR
  U[Browser] --> V[React on Vercel]
  V -->|HTTPS REST + Bearer token| D[Django REST API]
  D --> A[Accounts and RBAC]
  D --> L[Learning services]
  D --> AI[Gemini service adapter]
  D --> ML[ML / rules service]
  D --> S[Presigned upload service]
  A --> M[(MongoDB Atlas)]
  L --> M
  AI --> G[Google Gemini API]
  AI --> M
  ML --> M
  S --> O[(Cloud object storage)]
```

## Database decision

Use PyMongo directly for MongoDB Atlas. Django's standard ORM is not a native MongoDB integration. Collections initially include `users`, `tasks`, `ai_history`, `revoked_tokens`, and later `student_profiles`, `academic_records`, `attendance`, `assignments`, `assessments`, `learning_resources`, `career_profiles`, `certificates`, `opportunities`, `notifications`, `audit_events`, and `file_metadata`. Use ObjectId references, ownership filters on every user-owned query, unique indexes on normalized email, and backups through Atlas. Avoid embedding unbounded histories in one document.

## Roles

- `STUDENT`: own profile, learning records, tasks, AI tools and career workspace.
- `TEACHER`: institution-scoped learners and academic support, only after institution membership/consent rules are implemented.
- `INSTITUTION`: verified institutional administration; invitation/verification workflow still pending.
- `SUPER_ADMIN`: platform administration; never public self-registration. Provision only through a controlled operator procedure after one is implemented.

The current registration endpoint accepts only `STUDENT` and `TEACHER`; it does not yet grant institution-wide access to teachers.

## AI boundaries

Gemini calls are server-side only. The browser never receives the Gemini key. Task allow-list, prompt size limit, user rate limiting, response disclaimer and server-side history are included. Add provider retries with bounded backoff, prompt versioning, cost telemetry, moderation, retention controls and structured output validation before production.

## ML boundaries

The included intelligence endpoints are transparent deterministic calculations. There is no training dataset or trained model in this repository. Student performance, dropout risk and career predictions require lawful representative data, consent/notice, leakage checks, fairness analysis, held-out evaluation, calibration, model cards, versioning and human review. Do not present rule scores as ML.

## Cloud-only target

- Frontend: Vercel
- Backend: managed Docker/Python service
- Database: MongoDB Atlas
- AI: Gemini API
- File storage: S3-compatible object storage
- Development: GitHub Codespaces
- Source/CI: GitHub

A Codespaces forwarded port is for development only; production must use managed services.
