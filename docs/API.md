# API contracts

Base path: `/api/v1/`. Authenticated routes require `Authorization: Bearer <access_token>`.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/health/` | No | API and MongoDB ping |
| POST | `/auth/register/` | No | Student/Teacher registration |
| POST | `/auth/login/` | No | Login |
| GET | `/auth/me/` | Yes | Current account |
| POST | `/auth/logout/` | Yes | Revoke current token |
| GET, POST | `/learning/tasks/` | Yes | List/create own tasks |
| PATCH, DELETE | `/learning/tasks/{id}/` | Yes | Update/delete own task |
| POST | `/ai/generate/` | Yes | Gemini generation for allow-listed tasks |
| POST | `/intelligence/skill-gap/` | Yes | Transparent skill-set comparison |
| POST | `/intelligence/performance-insight/` | Yes | Descriptive assessment summary |
| POST | `/intelligence/performance-prediction/` | Yes | Trained model inference; returns 503 until a validated model artifact is configured |
| POST | `/storage/presigned-upload/` | Yes | Create short-lived object upload URL |

Success envelope: `{ "success": true, "message": "...", "data": {}, "meta": {} }`.
Error envelope: `{ "success": false, "message": "...", "code": "...", "errors": {} }`.
