---
sidebar_position: 1
title: Local Setup
description: Set up MarketInsightsAI for local development
---

# Local Development Setup

Get MarketInsightsAI running on your local machine.

## Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 18+ | `node --version` |
| Python | 3.12+ | `python --version` |
| Git | Any | `git --version` |
| PostgreSQL | 15+ | `psql --version` |

## Quick Start

```bash
# Clone both repositories
git clone https://github.com/patelyakshit/marketinsightsai-backend.git
git clone https://github.com/patelyakshit/marketinsightsai-frontend.git

# Start backend (Terminal 1)
cd marketinsightsai-backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Configure environment variables
uvicorn app.main:app --reload --port 8000

# Start frontend (Terminal 2)
cd marketinsightsai-frontend
npm install
npm run dev
```

## Detailed Setup

### 1. Backend Setup

#### Clone Repository

```bash
git clone https://github.com/patelyakshit/marketinsightsai-backend.git
cd marketinsightsai-backend
```

#### Create Virtual Environment

```bash
# Create
python -m venv .venv

# Activate (macOS/Linux)
source .venv/bin/activate

# Activate (Windows)
.venv\Scripts\activate
```

#### Install Dependencies

```bash
pip install -r requirements.txt
```

#### Configure Environment

Create `.env` file:

```bash
# Database (Supabase recommended)
DATABASE_URL=postgresql+asyncpg://postgres:[password]@[host]:6543/postgres

# OpenAI
OPENAI_API_KEY=sk-...

# Google (OAuth + Gemini)
GOOGLE_CLIENT_ID=...
GOOGLE_API_KEY=...

# JWT Secret (generate random string)
JWT_SECRET=your-secret-key-min-32-chars

# ArcGIS (optional for full GIS features)
ARCGIS_DATA_API_KEY=...

# CORS (local development)
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Sentry (optional)
SENTRY_DSN=
SENTRY_ENVIRONMENT=development
```

#### Initialize Database

```bash
python create_tables.py
```

#### Run Server

```bash
uvicorn app.main:app --reload --port 8000
```

Server runs at `http://localhost:8000`

### 2. Frontend Setup

#### Clone Repository

```bash
git clone https://github.com/patelyakshit/marketinsightsai-frontend.git
cd marketinsightsai-frontend
```

#### Install Dependencies

```bash
npm install
```

#### Run Development Server

```bash
npm run dev
```

App runs at `http://localhost:5173`

The frontend automatically connects to `http://localhost:8000` in development.

## Environment Variables

### Backend Required

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `OPENAI_API_KEY` | OpenAI API key |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `JWT_SECRET` | Secret for JWT signing |
| `CORS_ORIGINS` | Allowed origins |

### Backend Optional

| Variable | Description |
|----------|-------------|
| `GOOGLE_API_KEY` | Google API key (Gemini) |
| `ARCGIS_DATA_API_KEY` | ArcGIS API key |
| `SENTRY_DSN` | Sentry error tracking |
| `DEBUG` | Enable debug mode |

### Frontend

No environment variables needed for development. API URL is auto-detected.

## Database Setup

### Option 1: Supabase (Recommended)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Enable pgvector extension:
   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```
4. Get connection string from Settings → Database
5. Use the connection pooler URL (port 6543)

### Option 2: Local PostgreSQL

```bash
# Install PostgreSQL
# macOS
brew install postgresql

# Ubuntu
sudo apt install postgresql

# Create database
createdb marketinsights

# Enable pgvector
psql marketinsights -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

Connection string:
```
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/marketinsights
```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project or select existing
3. Enable Google Sign-In API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized JavaScript origins: `http://localhost:5173`
   - Authorized redirect URIs: `http://localhost:5173/auth/callback`
5. Copy Client ID to `.env`

## OpenAI Setup

1. Go to [platform.openai.com](https://platform.openai.com)
2. Create API key
3. Add to `.env` as `OPENAI_API_KEY`

## ArcGIS Setup (Optional)

For full GIS functionality:

1. Create account at [developers.arcgis.com](https://developers.arcgis.com)
2. Create new application
3. Generate API key with these permissions:
   - Geocoding
   - GeoEnrichment
   - Places (optional)
4. Add to `.env` as `ARCGIS_DATA_API_KEY`

## Verify Installation

### Backend Health Check

```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{"status": "healthy", "app": "MarketInsightsAI API"}
```

### Frontend

Open http://localhost:5173 in browser. You should see the login page.

### Test Chat

After signing in:
1. Click "AI Chat"
2. Type "Hello"
3. Verify AI responds

## Common Issues

### Port Already in Use

```bash
# Find process using port
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Database Connection Failed

1. Check DATABASE_URL format
2. Verify database is running
3. Check firewall/network settings

### CORS Errors

1. Verify `CORS_ORIGINS` includes your frontend URL
2. Include both `localhost` and `127.0.0.1`

### Module Not Found

```bash
# Ensure venv is activated
source .venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

### Google OAuth Not Working

1. Verify Client ID matches
2. Check authorized origins include your URL
3. Ensure popup blockers are disabled

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- Backend: `--reload` flag (already in command)
- Frontend: Built-in with Vite

### API Documentation

Interactive API docs at:
- Swagger: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Logging

Backend logs to console. Increase verbosity:

```python
# In app/main.py
import logging
logging.basicConfig(level=logging.DEBUG)
```

### Database Migrations

Currently manual. After schema changes:

```bash
python create_tables.py
```

## IDE Setup

### VS Code (Recommended)

Extensions:
- Python (Microsoft)
- Pylance
- ESLint
- Prettier
- Tailwind CSS IntelliSense

Settings:
```json
{
  "python.defaultInterpreterPath": "./.venv/bin/python",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

### PyCharm

1. Set interpreter to `.venv/bin/python`
2. Enable Django support (for templates)
3. Configure run configuration for uvicorn

---

## Related Documentation

- [Architecture](/docs/concepts/architecture) - System overview
- [Contributing](/docs/development/contributing) - Contribution guidelines
- [Deployment](/docs/development/deployment) - Deploy to production
