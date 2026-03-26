# 📝 Notes App

A minimal fullstack notes manager built with **FastAPI** (Python) on the backend and plain **HTML/CSS/JS** on the frontend.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Backend  | Python 3.8+, FastAPI, SQLite      |
| Frontend | HTML5, CSS3, Vanilla JavaScript   |

## Project Structure

```
notes-app/
├── backend/
│   ├── main.py          # FastAPI application
│   ├── requirements.txt # Python dependencies
│   └── notes.db         # SQLite database (auto-created)
├── frontend/
│   ├── index.html       # Main page
│   ├── style.css        # Styles
│   └── app.js           # Frontend logic
└── README.md
```

## Getting Started

### 1. Run the Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`.

### 2. Open the Frontend

Open `frontend/index.html` in your browser (double-click or use a local file server).

> **Note:** Make sure the backend is running before opening the frontend.

## API Endpoints

| Method | Endpoint         | Description              | Body                        |
|--------|------------------|--------------------------|-----------------------------|
| GET    | `/notes`         | Get all notes            | —                           |
| POST   | `/notes`         | Create a new note        | `{"title": "", "content": ""}` |
| PUT    | `/notes/{id}`    | Update an existing note  | `{"title": "", "content": ""}` |
| DELETE | `/notes/{id}`    | Delete a note            | —                           |

Interactive API docs are available at `http://localhost:8000/docs` (Swagger UI).
