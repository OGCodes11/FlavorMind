# FlavorMind MVP

FlavorMind MVP is a lightweight web app that provides:
- Ingredient substitution suggestions
- Craving-based food recommendations using a simple ML component

## Project Structure

- `backend/` Flask API
- `frontend/` React + Vite UI
- `data/` JSON datasets for substitutions and recipe metadata

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# optional: copy env defaults
cp .env.example .env
# if port 5000 is busy, change FLASK_PORT to 5001 in .env
python app.py
```

Backend runs at `http://localhost:5000` by default.

## Frontend Setup

### Option A: npm

```bash
cd frontend
# optional: copy env defaults
cp .env.example .env
# set VITE_API_BASE_URL to your backend URL, e.g. http://localhost:5001
npm install
npm run dev
```

### Option B: bun

```bash
cd frontend
# optional: copy env defaults
cp .env.example .env
# set VITE_API_BASE_URL to your backend URL, e.g. http://localhost:5001
bun install
bun run dev
```

Frontend runs at `http://localhost:3000`.

## API Endpoints

- `GET /health`
- `POST /substitute` with `{ "ingredient": "buttermilk" }`
- `POST /craving` with `{ "craving": "spicy comforting" }`

## ML Component Included

The first ML component uses TF-IDF + Nearest Neighbors over a small recipe dataset.
It converts recipe flavor text into vectors and returns nearest dishes to a free-text craving query.
