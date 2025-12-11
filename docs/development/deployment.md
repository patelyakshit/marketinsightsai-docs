---
sidebar_position: 4
title: Deployment
description: Deploy MarketInsightsAI to production
---

# Deployment Guide

Deploy MarketInsightsAI to production environments.

## Architecture Overview

| Component | Platform | Deploy From |
|-----------|----------|-------------|
| Frontend | Vercel | `main` branch |
| Backend | Railway | `prod` branch |
| Database | Supabase | Managed |
| Docs | Vercel | `main` branch |

## Frontend Deployment (Vercel)

### Initial Setup

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import `marketinsightsai-frontend` repo

2. **Configure Project**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

3. **Environment Variables**
   - None required (API URL is auto-detected)

4. **Domain Setup**
   - Add custom domain: `marketinsightsai.vercel.app`
   - Or configure custom domain

### Deployment Process

Automatic on push to `main`:

```bash
# Deploy to production
git checkout main
git pull origin main
git merge dev
git push origin main
# Vercel automatically deploys
```

### Preview Deployments

Every PR gets a preview URL automatically.

## Backend Deployment (Railway)

### Initial Setup

1. **Create Project**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose `marketinsightsai-backend` repo

2. **Configure Service**
   ```
   Root Directory: /
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

3. **Environment Variables**
   ```bash
   # Required
   DATABASE_URL=postgresql+asyncpg://...
   OPENAI_API_KEY=sk-...
   GOOGLE_CLIENT_ID=...
   JWT_SECRET=...
   CORS_ORIGINS=https://marketinsightsai.vercel.app

   # Optional
   GOOGLE_API_KEY=...
   ARCGIS_DATA_API_KEY=...
   SENTRY_DSN=...
   SENTRY_ENVIRONMENT=production
   ```

4. **Domain Setup**
   - Railway provides: `*.up.railway.app`
   - Or configure custom domain

### Deployment Process

```bash
# Merge to production branch
git checkout prod
git pull origin prod
git merge main
git push origin prod
# Railway automatically deploys
```

### Branch Strategy

```
dev → main → prod
     ↓       ↓
  Staging  Production
```

## Database (Supabase)

### Setup

1. **Create Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Choose region closest to users

2. **Enable Extensions**
   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

3. **Get Connection String**
   - Settings → Database
   - Use **Connection Pooling** URL (port 6543)
   - Add `?prepared_statement_cache_size=0` for SQLAlchemy

### Backup Strategy

Supabase provides:
- Point-in-time recovery (Pro plan)
- Manual backups via dashboard
- pg_dump for manual exports

## Documentation (Vercel)

### Deploy Docs Site

1. **Connect Repository**
   - Import `marketinsightsai-docs` repo to Vercel

2. **Configure Build**
   ```
   Framework Preset: Docusaurus 2
   Build Command: npm run build
   Output Directory: build
   ```

3. **Domain**
   - Configure `docs.marketinsightsai.com`

## Environment Configuration

### Production Checklist

```bash
# Backend .env for production
DEBUG=false
SENTRY_ENVIRONMENT=production
CORS_ORIGINS=https://marketinsightsai.vercel.app,https://www.marketinsightsai.com

# Security
JWT_SECRET=<long-random-string>
```

### CORS Configuration

```python
# Production CORS
CORS_ORIGINS = [
    "https://marketinsightsai.vercel.app",
    "https://www.marketinsightsai.com",
    "https://marketinsightsai.com",
]
```

## Monitoring

### Sentry (Error Tracking)

1. **Create Sentry Project**
   - Go to [sentry.io](https://sentry.io)
   - Create Python/FastAPI project

2. **Configure Backend**
   ```bash
   SENTRY_DSN=https://xxx@sentry.io/xxx
   SENTRY_ENVIRONMENT=production
   ```

3. **Test Integration**
   ```python
   import sentry_sdk
   sentry_sdk.capture_message("Test message")
   ```

### Health Checks

```bash
# Backend health
curl https://marketinsightsai-backend-production.up.railway.app/api/health

# Frontend
# Vercel provides automatic health monitoring
```

### Uptime Monitoring

Consider using:
- UptimeRobot (free)
- Pingdom
- Better Uptime

## Scaling

### Backend Scaling (Railway)

```yaml
# railway.toml (optional)
[deploy]
startCommand = "uvicorn app.main:app --host 0.0.0.0 --port $PORT --workers 4"
restartPolicyType = "ON_FAILURE"
```

### Database Scaling

Supabase scaling options:
- Upgrade plan for more resources
- Enable connection pooling (PgBouncer)
- Add read replicas (Enterprise)

### Frontend Scaling

Vercel handles automatically:
- Global CDN
- Edge functions
- Auto-scaling

## Rollback

### Frontend Rollback

```bash
# Via Vercel Dashboard
# Deployments → Select previous → Promote to Production

# Or via CLI
vercel rollback
```

### Backend Rollback

```bash
# Via Railway Dashboard
# Deployments → Select previous → Redeploy

# Or revert git
git checkout prod
git revert HEAD
git push origin prod
```

## CI/CD Pipeline

### GitHub Actions (Optional)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main, prod]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.12'
      - name: Install dependencies
        run: pip install -r requirements.txt
      - name: Run tests
        run: pytest

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/prod'
    steps:
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## Troubleshooting

### Deployment Failed

1. **Check build logs** in Railway/Vercel dashboard
2. **Verify environment variables** are set correctly
3. **Check for missing dependencies**
4. **Review recent changes** that might have broken build

### Database Connection Issues

1. **Verify DATABASE_URL** format
2. **Check Supabase status** page
3. **Ensure IP whitelist** if using (not needed for Railway)
4. **Check connection pool** limits

### CORS Errors

1. **Verify CORS_ORIGINS** includes frontend URL
2. **Check for trailing slashes** (shouldn't have them)
3. **Ensure protocol matches** (https vs http)

---

## Related Documentation

- [Local Setup](/docs/development/setup) - Development environment
- [Architecture](/docs/concepts/architecture) - System design
- [Contributing](/docs/development/contributing) - Development workflow
