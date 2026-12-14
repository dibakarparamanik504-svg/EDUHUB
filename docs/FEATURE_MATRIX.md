# EDUHUB feature delivery matrix

This matrix prevents a UI card from being mistaken for a working feature.

| Module | Required capabilities from specification | Current repository status |
|---|---|---|
| Admission Hub | Admission guidance, institution/course finder, eligibility, deadlines, documents, application tracker | UI preview only; no verified external institution/admission feed yet |
| Student Hub | Profiles, academic records, attendance, assignments, exams, teacher/student dashboards | User identity and personal task CRUD foundation; academic CRUD and teacher/institution scopes pending |
| AI Intelligence | Performance, academic support, dropout risk, knowledge gaps, recovery plan, analytics | Transparent rule-based insights; performance model training pipeline + cloud artifact inference route; no dropout model or verified dataset |
| AI Learning Lab | Notes, PDF summary, doubt solving, exam/MCQ, flashcards, adaptive learning, study buddy, learning path, multilingual | Central Gemini endpoint supports prompt task types; PDF parsing, saved content, quiz/flashcard persistence and voice UI integration pending |
| Resume & Portfolio | Resume analysis, ATS insights, skill gaps, resume rewrite, portfolio, skill passport, certificates | Skill-set comparison endpoint; resume parsing, ATS evaluation, portfolio and issuer verification pending |
| Career Hub | Career recommendation, future skills, multi-career simulator, job-ready score, JD match, assessments, projects | UI preview + basic skill comparison; external labour-market data and validated recommender pending |
| Interview Lab | Technical/HR/voice mock interviews, feedback, communication assessment | Gemini task type available; session orchestration, voice capture and scoring rubric pending |
| Research Hub | Paper assistant/summarizer, topic discovery, project ideas, resource finder | Gemini task type available; paper ingestion, citation retrieval and resource index pending |
| Scholarships & Opportunities | Scholarship navigator, eligibility, government schemes, bookmarks, deadlines | UI preview only; official feeds, source verification and alert scheduler pending |
| Digital Skill Passport | Skills, projects, certificates, milestones, shareable profile | UI preview only; credential issuer integrations pending |
| Advanced AI | Voice mentor, Bengali/multilingual, user-reported burnout support, peer matching, rural opportunities, offline-first, accessibility | Text language parameter supported by Gemini endpoint; other capabilities pending; no diagnosis or unsupported claims |
| Authentication | Student/Teacher registration, login, logout, current user, roles | Implemented foundation; email verification, reset, invitations, refresh-cookie hardening and production security review pending |
| Storage | Private cloud uploads, validation, metadata, background processing | S3-compatible presigned upload URL API; file metadata, scanning, processing jobs and UI integration pending |
| Operations | Monitoring, audit logs, backup, CI, testing, deployment | Basic CI workflow and deployment template; integration tests, monitoring, backups, production deployment pending |
