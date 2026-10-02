# Pathway / வழிகாட்டி — Tamil Nadu +2 Career Guide

An interactive mobile app for Tamil Nadu students who finish +2 (Class 12) to decide
which line of study to take. All **345 courses across 22 fields** from the Tamil Nadu
+2 Career Decision Chart (2026-27) are built in — browse by field, filter by your +2
group (PCM / PCB / Computer Science / Commerce / Arts), search any course instantly,
see exactly how to reach each course (eligible groups + admission paths like TNEA,
NEET, TNGASA, CLAT, NATA), and chat with the AI counselor **Vazhi**.

- **Frontend**: Expo (React Native) + Expo Router, bilingual Tamil + English, dark/light mode
- **Backend**: FastAPI (Python) + MongoDB (Motor async driver)
- **AI Counselor**: OpenAI via the Emergent LLM key (`emergentintegrations`)

---

## Project Structure

```
app/
├── backend/
│   ├── server.py          # FastAPI app — all /api routes
│   ├── career_data.py     # All 345 courses, 22 categories, groups, route glossary
│   ├── requirements.txt   # Python dependencies
│   └── .env               # Backend environment variables (create this)
└── frontend/
    ├── app/               # Expo Router screens (file-based routing)
    │   ├── (tabs)/        # Home, Browse, Counselor, Settings tabs
    │   ├── category/[code].tsx, course.tsx, search.tsx, guided.tsx, mobile-qr.tsx, saved.tsx
    │   └── _layout.tsx
    ├── src/
    │   ├── theme.ts       # Light/dark color tokens
    │   ├── i18n.ts        # Tamil + English strings
    │   ├── api.ts         # API client + React Query hooks
    │   ├── prefs.tsx      # Theme + language preferences (persisted)
    │   └── favs.tsx       # Saved courses (local storage)
    ├── package.json
    └── .env               # Frontend environment variables (create this)
```

---

## Prerequisites

| Tool | Version | Check |
| --- | --- | --- |
| **Node.js** | 20.19.4 or newer (LTS 20/22 recommended) | `node -v` |
| **Yarn** | 1.22.x (classic) | `yarn -v` |
| **Python** | 3.10 or newer | `python3 --version` |
| **MongoDB** | 6.x / 7.x (local install or Docker) | `mongod --version` |
| **Expo Go app** | Latest, on your phone (App Store / Play Store) | — |

Optional for device builds: JDK 17, Android Studio (SDK + emulator) if you want to run
an Android emulator locally.

---

## Backend Setup (FastAPI + MongoDB)

1. **Start MongoDB** (pick one):
   ```bash
   # Option A: local service
   sudo systemctl start mongod        # or: brew services start mongodb-community

   # Option B: Docker
   docker run -d -p 27017:27017 --name mongo mongo:7
   ```

2. **Create the backend environment file** — `backend/.env`:
   ```env
   MONGO_URL="mongodb://localhost:27017"
   DB_NAME="vazhikatti"
   EMERGENT_LLM_KEY=sk-emergent-your-key-here
   ```
   > `EMERGENT_LLM_KEY` powers the AI counselor (OpenAI GPT via the Emergent
   > integrations library). Without it the rest of the app works, but
   > `POST /api/counselor/chat` will fail. Get a key from your Emergent workspace
   > (Profile → Universal Key) or replace the provider in `server.py` with your own
   > OpenAI key.

3. **Install dependencies and run**:
   ```bash
   cd backend
   python3 -m venv .venv
   source .venv/bin/activate            # Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn server:app --host 0.0.0.0 --port 8001 --reload
   ```

4. **Verify** — the API should respond:
   ```bash
   curl http://localhost:8001/api/
   # {"message":"Vazhikatti API","courses":345}
   curl http://localhost:8001/api/meta
   curl "http://localhost:8001/api/search?q=mbbs"
   ```

   No database seeding is needed — all course data ships inside `career_data.py`.
   MongoDB is only used to persist AI counselor chat sessions (`counselor_sessions`).

   Interactive API docs: http://localhost:8001/docs

---

## Frontend Setup (Expo)

1. **Create the frontend environment file** — `frontend/.env`:
   ```env
   # Base URL of the backend. The app appends /api automatically.
   EXPO_PUBLIC_BACKEND_URL=http://localhost:8001
   ```
   > **Testing on a real phone?** Replace `localhost` with your computer's LAN IP
   > (e.g. `http://192.168.1.10:8001`) so the phone can reach the backend on the
   > same Wi-Fi network. Find it with `ipconfig` (Windows) or `ifconfig` / `ip addr`
   > (macOS/Linux).

2. **Install dependencies and start**:
   ```bash
   cd frontend
   yarn install
   yarn start          # same as: npx expo start
   ```

3. **Open the app**:
   - **Phone (recommended)**: install **Expo Go**, then scan the QR code shown in the
     terminal (Android: scan inside Expo Go; iPhone: scan with the Camera app).
   - **Android emulator**: press `a` in the terminal.
   - **iOS simulator** (macOS only): press `i`.
   - **Web browser**: press `w` (or open http://localhost:8081).

4. The app also has an in-app QR screen: **Home → "Test on Mobile (QR Code)"** shows
   scannable codes for both Expo Go and the web preview.

---

## Running the Full Stack Locally (summary)

```bash
# Terminal 1 — database (if not running as a service)
docker run -d -p 27017:27017 mongo:7

# Terminal 2 — backend on :8001
cd backend && source .venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8001 --reload

# Terminal 3 — frontend (Expo dev server)
cd frontend && yarn start
```

---

## Building an Android APK

### Option A — Emergent platform (easiest, managed)
Click **Publish** (top-right of the Emergent workspace) → Deploy → generate the
Android build. Emergent provides `.APK` and `.AAB` files from the deployment panel.
Redeploy after code changes (free).

### Option B — EAS Build (independent, outside Emergent)
To build entirely on your own infrastructure/account:

1. Install the EAS CLI and log in with your own Expo account:
   ```bash
   npm install -g eas-cli
   eas login
   ```

2. Copy the project out of the Emergent workspace (or clone your exported repo),
   then configure EAS once — this generates an `eas.json` for your own project:
   ```bash
   cd frontend
   eas build:configure -p android
   ```

3. Make sure `frontend/app.json` keeps its Android package id
   (`android.package`) and run a preview (APK) build:
   ```bash
   eas build -p android --profile preview
   ```
   The default `preview` profile produces an installable **APK**. For a Play Store
   **AAB**, use `eas build -p android --profile production`.

4. Download the APK from the link EAS prints when the build finishes, and install
   it on any Android phone (allow "Install unknown apps" when prompted).

### Option C — Local build (no Expo account)
```bash
cd frontend
npx expo prebuild -p android        # generates the android/ native project
cd android && ./gradlew assembleRelease
# APK at android/app/build/outputs/apk/release/app-release.apk
```
Requires JDK 17 and the Android SDK installed locally.

> Note: environment variables prefixed with `EXPO_PUBLIC_` are bundled into the app
> at build time. For APK builds, point `EXPO_PUBLIC_BACKEND_URL` at a publicly
> reachable backend (deployed FastAPI), not `localhost`.

---

## Backend API Reference (all routes are prefixed with `/api`)

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/` | Health check + course count |
| GET | `/api/meta` | +2 groups, eligibility key, disclaimers, route glossary |
| GET | `/api/categories` | All 22 categories with courses (`?group=PCB` filters by +2 group) |
| GET | `/api/categories/{code}` | One category, e.g. `/api/categories/A` |
| GET | `/api/search?q=term` | Instant search across all 345 course names |
| GET | `/api/courses/{id}` | One course with eligible groups, e.g. `/api/courses/D-0` |
| POST | `/api/counselor/chat` | AI counselor chat `{message, session_id?}` |
| GET | `/api/counselor/history/{session_id}` | Chat history for a session |

---

## Troubleshooting

- **Phone can't reach backend** — use your LAN IP in `EXPO_PUBLIC_BACKEND_URL`, keep
  phone and computer on the same Wi-Fi, and make sure the firewall allows port 8001.
- **"EMERGENT_LLM_KEY" errors on chat** — the key is missing/invalid in
  `backend/.env`; the rest of the app still works.
- **Metro cache issues** — `cd frontend && yarn start --clear`.
- **Python venv issues** — delete `backend/.venv` and recreate it with Python 3.10+.
