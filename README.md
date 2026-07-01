# ⚡ FlashLearn — Flashcard Quiz Web Application

> A production-quality flashcard study application built with Node.js, Express, EJS, and SQLite.
> Created for the **CodeAlpha Internship — Task 1: Flashcard Quiz App**.

---

## 📖 Project Overview

FlashLearn lets you create, organize, and study flashcards through a clean,
modern, fully responsive web interface. It includes a dashboard with study
statistics, a searchable/filterable flashcard library, a distraction-free
study mode with a flip-card animation, and a full REST API for programmatic
access.

---

## ✨ Features

- **Landing page** with hero section, feature highlights, and call-to-action
- **Dashboard** with live stats (total cards, categories, studied today, favorites)
- **Full CRUD** — Add, Edit, Delete flashcards with server-side validation
- **Realtime search** across question, answer, and category
- **Category filtering**, including support for custom categories
- **Study Mode** — flip-card animation, Previous/Next navigation, progress bar,
  keyboard shortcuts (←, →, Space), and deck shuffling
- **Favorites** — mark important cards for later
- **Duplicate card** shortcut
- **Statistics page** — cards by category, recent activity feed
- **REST API** — full JSON API for all flashcard operations
- **Input validation & sanitization** on both client and server
- **Parameterized SQL queries** — no SQL injection risk
- **Responsive design** — works on mobile, tablet, and desktop
- **Graceful 404 / 500 error pages**

---

## 🖼️ Screenshots

> _Add screenshots here after running the app locally:_
> - `docs/screenshots/landing.png`
> - `docs/screenshots/dashboard.png`
> - `docs/screenshots/flashcards.png`
> - `docs/screenshots/study-mode.png`
> - `docs/screenshots/statistics.png`

---

## 🛠️ Technologies Used

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, EJS |
| Backend    | Node.js, Express.js                 |
| Database   | SQLite (via `sqlite3`)              |
| Validation | express-validator                   |
| Logging    | morgan                              |
| Package Manager | npm                             |

> **Why `sqlite3` instead of `better-sqlite3`?** The `sqlite3` package ships
> prebuilt binaries for a much wider range of platforms/Node versions, so
> `npm install` generally succeeds on Windows without needing Visual Studio
> C++ Build Tools. It's callback-based under the hood, so this project wraps
> it in Promises (see `database/db.js`) and uses `async`/`await` consistently
> throughout the models, controllers, and routes.

---

## 📋 Requirements

- [Node.js](https://nodejs.org/) v16 or higher
- npm (bundled with Node.js)
- A modern web browser
- VS Code (recommended, not required)

No manual database setup is required — SQLite initializes automatically on first run.

---

## 🚀 Installation & Running the Project

```bash
# 1. Extract the project (if downloaded as a ZIP) and move into it
cd flashlearn

# 2. Install dependencies
npm install

# 3. Start the application
npm start
```

Then open your browser at:

```
http://localhost:3000
```

That's it — the SQLite database (`database/flashcards.db`) is created and
seeded automatically the first time the server starts.

### Optional: Development mode (auto-restart on file changes)

```bash
npm run dev
```

### Troubleshooting `npm install`

`sqlite3` publishes prebuilt binaries for current Node.js LTS versions
(including Node 22), so `npm install` should complete without any compiler
toolchain in almost all cases. If it ever falls back to building from
source on an unusual platform, install a matching Node LTS version (18, 20,
or 22) and try again — that resolves the vast majority of install issues.

---

## 📁 Folder Structure

```text
flashlearn/
├── controllers/
│   └── flashcardController.js   # Request handlers (pages + REST API)
├── database/
│   ├── db.js                    # SQLite connection, schema, seed data
│   └── flashcards.db            # Auto-generated SQLite database file
├── middleware/
│   ├── errorHandler.js          # 404 + centralized error handling
│   └── validateFlashcard.js     # express-validator rules
├── models/
│   └── flashcardModel.js        # All database queries (parameterized)
├── public/
│   ├── css/style.css            # Design system + all component styles
│   ├── js/
│   │   ├── flashcards.js        # Search, filter, favorite, duplicate, delete
│   │   ├── study.js             # Flip card, navigation, shuffle, progress
│   │   └── form.js              # Client-side form validation
│   ├── images/
│   └── icons/
├── routes/
│   ├── api.js                   # REST API routes (/api/...)
│   └── pages.js                 # Server-rendered page routes
├── utils/
│   ├── logger.js                 # Simple timestamped logger
│   └── asyncHandler.js           # Wraps async route handlers for Express 4
├── views/
│   ├── partials/                # head, navbar, footer includes
│   ├── landing.ejs              # Splash/landing page
│   ├── home.ejs                 # Dashboard
│   ├── flashcards.ejs           # Browse/manage flashcards
│   ├── add.ejs / edit.ejs       # Flashcard forms
│   ├── study.ejs                # Study mode
│   ├── statistics.ejs           # Statistics page
│   ├── 404.ejs / error.ejs      # Error pages
├── server.js                    # Application entry point
├── package.json
└── README.md
```

---

## 🔌 API Documentation

Base URL: `http://localhost:3000/api`

| Method | Endpoint                          | Description                          |
|--------|------------------------------------|---------------------------------------|
| GET    | `/flashcards`                     | Get all flashcards (supports `?category=` and `?search=`) |
| GET    | `/flashcards/search?q=term`       | Search flashcards                     |
| GET    | `/flashcards/:id`                 | Get a single flashcard                |
| POST   | `/flashcards`                     | Create a new flashcard                |
| PUT    | `/flashcards/:id`                 | Update an existing flashcard          |
| DELETE | `/flashcards/:id`                 | Delete a flashcard                    |
| POST   | `/flashcards/:id/favorite`        | Toggle favorite status                |
| POST   | `/flashcards/:id/study`           | Increment study count (used in Study Mode) |
| POST   | `/flashcards/:id/duplicate`       | Duplicate a flashcard                 |
| GET    | `/categories`                     | Get all available categories          |
| GET    | `/stats`                          | Get aggregate statistics              |

**Example request body** for `POST /api/flashcards`:

```json
{
  "question": "What is a closure in JavaScript?",
  "answer": "A function bundled with its lexical scope.",
  "category": "Programming"
}
```

**Example response:**

```json
{
  "success": true,
  "data": {
    "id": 13,
    "question": "What is a closure in JavaScript?",
    "answer": "A function bundled with its lexical scope.",
    "category": "Programming",
    "favorite": 0,
    "study_count": 0,
    "created_at": "2026-07-01 10:00:00",
    "updated_at": "2026-07-01 10:00:00"
  }
}
```

---

## 🗄️ Database Schema

**Table: `flashcards`**

| Column       | Type    | Description                       |
|--------------|---------|------------------------------------|
| id           | INTEGER | Primary key, auto-increment        |
| question     | TEXT    | The flashcard question             |
| answer       | TEXT    | The flashcard answer               |
| category     | TEXT    | Category name                      |
| favorite     | INTEGER | 0 or 1                             |
| study_count  | INTEGER | Number of times studied            |
| created_at   | TEXT    | Creation timestamp                 |
| updated_at   | TEXT    | Last updated timestamp             |

---

## 🔒 Security & Validation

- All SQL queries use **parameterized statements** (via `sqlite3`, positional `?` placeholders) — no string concatenation, no SQL injection risk.
- All form/API input is validated and sanitized using `express-validator` (required fields, max length, HTML-escaping).
- Errors are handled centrally and never leak stack traces in production mode.

---

## 🔮 Future Improvements

- User accounts & authentication (multi-user support)
- Spaced-repetition scheduling algorithm
- Import/export flashcards (CSV/JSON)
- Dark mode toggle
- Chart-based statistics (via Chart.js)
- Offline/PWA support

---

## 👤 Author

Built as part of the **CodeAlpha Internship Program — Task 1**.

## 📄 License

This project is licensed under the MIT License.
