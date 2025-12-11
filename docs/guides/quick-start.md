---
sidebar_position: 1
title: Quick Start
description: Get started with MarketInsightsAI in 5 minutes
---

# Quick Start Guide

Get up and running with MarketInsightsAI in just a few minutes.

## Using the Web App

The fastest way to try MarketInsightsAI is through our web application.

### Step 1: Sign In

1. Visit [marketinsightsai.vercel.app](https://marketinsightsai.vercel.app)
2. Click **Sign in with Google**
3. Authorize the application

### Step 2: Upload Your Data

MarketInsightsAI works best with store location data. Prepare an Excel file with:

| Store Name | Address | City | State | ZIP |
|------------|---------|------|-------|-----|
| Store #1 | 123 Main St | Dallas | TX | 75201 |
| Store #2 | 456 Oak Ave | Austin | TX | 78701 |

**Supported formats**: `.xlsx`, `.xls`, `.csv`

### Step 3: Chat with AI

Once your data is uploaded, you can ask questions like:

- *"What are the demographics for Store #1?"*
- *"Generate a Tapestry report for the Dallas location"*
- *"Create marketing content for our Austin store"*
- *"Compare the customer profiles of both stores"*

### Step 4: Generate Reports

To create a detailed PDF report:

1. Type: *"Generate a Tapestry report for [store name]"*
2. Wait for the AI to process (you'll see progress updates)
3. Click the download link when ready

## Using the API

For programmatic access, use our REST API.

### Authentication

First, obtain a JWT token via Google OAuth:

```bash
# Exchange Google OAuth token for JWT
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/auth/google \
  -H "Content-Type: application/json" \
  -d '{"token": "YOUR_GOOGLE_OAUTH_TOKEN"}'
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

### Chat Endpoint

Send messages to the AI:

```bash
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/chat/with-file \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What demographics should I target for a coffee shop?",
    "use_knowledge_base": true
  }'
```

### Agent V2 Endpoint (Recommended)

For the full agent experience with transparency:

```bash
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/process \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Generate a report for 123 Main St, Dallas, TX",
    "stream": false,
    "use_agent_system": true
  }'
```

### Streaming Response

For real-time updates, use the streaming endpoint:

```bash
curl -N -X POST https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/process/stream \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Analyze the demographics at 456 Oak Ave, Austin, TX"
  }'
```

This returns Server-Sent Events (SSE):
```
event: status
data: {"message": "Processing started", "session_id": "abc123"}

event: status
data: {"message": "Request classified as: tapestry"}

event: chunk
data: {"text": "Based on the demographic analysis..."}

event: complete
data: {"response": "...", "actions_taken": [...]}
```

## What's Next?

Now that you're up and running:

- [Chat Interface Guide](/docs/guides/chat-interface) - Learn advanced chat features
- [Tapestry Reports](/docs/guides/tapestry-reports) - Deep dive into reports
- [API Reference](/docs/api/overview) - Full API documentation
- [Agent System](/docs/concepts/agent-system) - Understand how agents work

## Need Help?

- Check our [FAQ](/docs/faq) for common questions
- Report issues on [GitHub](https://github.com/patelyakshit/marketinsightsai-backend/issues)
