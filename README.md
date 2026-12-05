# InterviewAce

AI-powered mock interview preparation platform developed as a final-year college team project.

## Overview

**InterviewAce** helps college students and fresh graduates practice technical, HR, and behavioral interviews in a browser-based simulation environment. Candidates configure a target role and track, verify camera and microphone readiness, respond using speech recognition or text, and review deterministic evaluation reports.

The repository consists of two parts:
- **Frontend (`src/`)**: React + Vite client application featuring a White & Emerald light theme, local question banks, Web Speech APIs, webcam previews, and browser `localStorage`/`sessionStorage` persistence.
- **Backend (`server/`)**: Node.js + Express API foundation with Zod environment validation, Mongoose connection handling, Helmet/CORS/rate-limiting security middleware, centralized error handling, and health/liveness endpoints.

## Features

- **Simulated Interview Room**: Animated AI interviewer ("Ace"), Web Speech API text-to-speech question playback, live speech-to-text transcription with text editor fallback, webcam feed, and tab-switch proctoring alerts.
- **Role-Based Question Engine**: Local question banks covering JavaScript, React, HTML/CSS, Java, Python, SQL/DBMS, HR, and Behavioral (STAR) interviews.
- **Pre-Flight Device Check**: Camera preview and real-time microphone audio level detection using `getUserMedia` and the Web Audio API.
- **Evaluation Reports & Analytics**: Overall score radial gauge, 5-category competency progress bars, strengths/improvements summaries, and expandable question-by-question benchmark answers.
- **Session History & Profile Settings**: Searchable and filterable history table, JSON backup export, candidate profile customization, and speech/session preferences.
- **Backend Infrastructure**: Express API server with MongoDB connection management, rate limiting, structured JSON responses, and automated tests.

## Technology Stack

### Frontend
- **React 19** & **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Zustand v5** (`persist` middleware)
- **Recharts v3** & **Lucide React**
- **Axios**
- **Browser APIs**: Web Speech API (`SpeechSynthesis`, `SpeechRecognition`), `getUserMedia`, Web Audio API

### Backend
- **Node.js** (ES Modules) & **Express v5**
- **MongoDB** & **Mongoose v9**
- **Validation & Security**: `zod`, `helmet`, `cors`, `express-rate-limit`, `dotenv`, `morgan`
- **Testing**: `node --test`, `supertest`

## Project Structure

```text
InterviewAce-Major-Project/
├── public/
│   └── favicon.svg
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # Mongoose connection & status helpers
│   │   │   └── env.js                 # Zod environment validation
│   │   ├── controllers/
│   │   │   └── healthController.js    # /api/health & /api/health/live handlers
│   │   ├── middleware/
│   │   │   ├── errorMiddleware.js     # Centralized JSON error handler
│   │   │   ├── notFoundMiddleware.js  # 404 route handler
│   │   │   └── rateLimitMiddleware.js # IP rate limiting
│   │   ├── routes/
│   │   │   ├── healthRoutes.js
│   │   │   └── index.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   └── asyncHandler.js
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   └── health.test.js
│   ├── .env.example
│   └── package.json
├── src/
│   ├── components/
│   │   ├── common/                    # Badge, BrandLogo, Button, Card, EmptyState, Input, Loader, Modal, ProgressBar, ScoreRadial, Select, Textarea, Toast
│   │   └── layout/                    # DashboardLayout, ErrorBoundary, Footer, MainLayout, ProtectedRoute, PublicNavbar
│   ├── data/
│   │   └── questions.js               # Structured local question bank
│   ├── hooks/
│   │   └── useSpeech.js               # SpeechSynthesis & SpeechRecognition hook
│   ├── pages/                         # Landing, Auth, Dashboard, Setup, DeviceCheck, Room, Report, History, Detail, Profile, Settings, About, NotFound
│   ├── services/                      # apiClient, authService, interviewService
│   ├── store/                         # useAuthStore, useInterviewStore
│   ├── utils/
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Prerequisites

- **Node.js** v20 or higher
- **npm** v10 or higher
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas URI)

## Installation & Setup

1. **Install frontend dependencies (from project root):**
   ```bash
   npm install
   ```

2. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   cd ..
   ```

## Environment Configuration

1. **Frontend (`.env` in project root, optional):**
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_API_URL=http://localhost:5000/api
   ```

2. **Backend (`server/.env`):**
   ```bash
   cp server/.env.example server/.env
   ```
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/interviewace
   CLIENT_URL=http://localhost:5173
   ```

## Running Locally

### Frontend
From the project root:
```bash
npm run dev
```
Runs the Vite dev server on `http://localhost:3000` (configured in `vite.config.js`).

To build for production:
```bash
npm run build
```

### Backend
From `server/`:
```bash
npm run dev     # Development mode with nodemon
npm start       # Standard Node.js startup
```
API server listens on `http://localhost:5000`.

## Testing

Run backend automated tests from `server/`:
```bash
npm test
```
Tests run with Node's built-in test runner (`node --test`) and Supertest, covering health/liveness responses, 404/JSON error handling, CORS origin checks, and Helmet security headers.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Checks API and MongoDB connection status (`200` when connected, `503` when disconnected) |
| `GET` | `/api/health/live` | Liveness probe returning `200` when the HTTP server process is running |

## Current Limitations

- Frontend authentication (`authService.js`), interview sessions (`interviewService.js`), and history/profile persistence currently use client-side mock services and browser storage (`localStorage` / `sessionStorage`).
- Backend database models, authentication endpoints, interview persistence APIs, and external LLM/resume-parsing integrations are not yet connected on this branch.
- Speech recognition relies on browser Web Speech API support (best supported in Chromium-based browsers); a text input workspace is provided as a fallback.

## Team Structure

Developed by a 5-member final-year college engineering team (`src/pages/AboutPage.jsx`):
- **Member 1**: Core architecture, routing, Zustand stores, and backend foundation
- **Member 2**: Landing page and authentication UI
- **Member 3**: Candidate dashboard, interview setup, and question engine
- **Member 4**: Device pre-flight check, media/speech hooks, and live interview room
- **Member 5**: Evaluation reports, session history, profile, and settings
