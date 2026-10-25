# Pathway / Vazhikatti — Product Requirements Document

## Original Problem Statement
Build an interactive Expo mobile app for Tamil Nadu students who finished +2, to help them
decide which line of study to take. Data source is a PDF (Tamil Nadu +2 Career Decision Chart
2026-27). Clickable buttons to choose a field of study from the start; after choosing, all
options for that field are shown. All PDF data must be accommodated.

## User Choices
- Explore: BOTH browse-by-field and a short guided flow (pick +2 group).
- Language: Bilingual Tamil + English.
- AI: AI counselor chat using the Emergent LLM key.
- Design: clean, student-friendly (agent-selected — warm terracotta, iOS-native clean).
- Extra: landing hero image, dark/light mode toggle, home + back/forward navigation everywhere.

## Architecture
- **Backend**: FastAPI + MongoDB (Motor). All 345 courses across 22 categories (A–V) live in
  `career_data.py` and are served via `/api` endpoints. AI counselor uses
  `emergentintegrations` (OpenAI `gpt-5.4`) with sessions persisted in `counselor_sessions`.
  - `GET /api/meta` — groups, eligibility key, disclaimers, totals
  - `GET /api/categories[?group=]` — all/ filtered categories with courses
  - `GET /api/categories/{code}[?group=]` — one category
  - `POST /api/counselor/chat` — multi-turn AI counselor
  - `GET /api/counselor/history/{session_id}`
- **Frontend**: Expo Router. Bottom tabs (Home / Browse / Counselor / Settings) + stack routes
  `category/[code]`, `course`, `guided` (modal). Theme in `src/theme.ts` (light + dark, context
  driven so the toggle works on web and native). Bilingual UI via `src/i18n.ts` + `src/prefs.tsx`.

## User Personas
- A Tamil Nadu student who just finished +2 and is unsure which degree/stream to pursue.
- A parent/mentor helping the student compare options in Tamil or English.

## Core Requirements (static)
- Every PDF course, group, eligibility key and disclaimer represented in-app (345 courses).
- Choose field from the start (Home grid + Browse) and a guided +2-group flow.
- Bilingual Tamil + English, dark/light mode, always-available Home + Back navigation.
- AI counselor grounded in the chart data.

## Implemented (2026-06-29)
- Full backend data + endpoints (345 courses, 22 categories) — 17/17 backend tests pass.
- Home with hero image, primary actions, bilingual category grid.
- Browse tab with +2 group filter chips → category list → course list.
- Guided modal flow: pick group → Quick Decision Map + filtered fields → courses.
- Course detail with eligibility-key expansion, admission route, disclaimer, "Ask Vazhi" CTA.
- AI Counselor chat (Emergent LLM gpt-5.4) with starter prompt chips + persisted sessions.
- Settings: Light/Dark/System theme toggle, English/Tamil language toggle, eligibility key, about.
- Language toggle (EN/தமிழ்) directly on the landing hero.
- Global course search (`/api/search`, /search screen) reachable from Home and Browse; live
  debounced results across all 345 courses + category names.
- Course detail "How to reach this course": eligible +2 group chips (computed per course) and
  explained admission path (bilingual route glossary for TNEA/NEET/TNGASA/CLAT/NATA/UNI etc.).
- Dedicated "Scan to Test on Mobile" (`/mobile-qr`) screen with live Expo Go QR code, mobile browser
  QR code, one-tap URL copy button, and 3-step instructions for Android & iOS; accessible from both
  Home and Settings.

- (2026-06) Second PDF "+2 Streams & Courses Guide" integrated: Home now starts with two major
  divisions — **Tamil Nadu State Board** and **CBSE** (`boards_data.py`, `GET /api/boards`,
  `GET /api/boards/{code}`). Board screen (`/board/[code]`) shows subject structure, authority,
  streams grouped by section (Academic/Vocational, Science/Commerce/Humanities) with group codes,
  CBSE skill electives, and State Board vs CBSE comparison. Stream screen (`/stream`) shows core
  subjects + selectable 4th subject/elective that refines matching groups (comma `?group=PCM,CS`
  union filter) → fields open → courses. Old group browse kept as secondary action.

## Backlog / Remaining
- P1: Save/bookmark favourite courses; compare two courses side by side.
- P2: Share a course/field; streaming AI replies (currently single-response).

## Next Tasks
- Finish bookmarking + compare courses side by side.
