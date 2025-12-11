---
sidebar_position: 1
title: API Overview
description: MarketInsightsAI REST API overview and getting started
---

# API Overview

MarketInsightsAI provides a REST API for programmatic access to all platform features.

## Base URL

| Environment | URL |
|-------------|-----|
| **Production** | `https://marketinsightsai-backend-production.up.railway.app` |
| **Local Development** | `http://localhost:8000` |

## API Versions

| Version | Status | Prefix |
|---------|--------|--------|
| **V1** (Legacy) | Stable | `/api/` |
| **V2** (Agent) | Beta | `/api/v2/` |

We recommend using **V2 endpoints** for new integrations.

## Quick Start

### 1. Get Authentication Token

```bash
# Exchange Google OAuth token for JWT
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/auth/google \
  -H "Content-Type: application/json" \
  -d '{"token": "YOUR_GOOGLE_OAUTH_TOKEN"}'
```

### 2. Make Authenticated Request

```bash
curl https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 3. Process a Request

```bash
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/process \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What demographics are at 123 Main St, Dallas, TX?",
    "stream": false
  }'
```

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

See [Authentication](/docs/api/authentication) for details.

## Endpoints Summary

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/google` | Authenticate with Google |
| `POST` | `/api/v2/agent/process` | Process request (Agent V2) |
| `POST` | `/api/v2/agent/process/stream` | Process with SSE streaming |
| `GET` | `/api/v2/agent/tools` | List available tools |
| `GET` | `/api/v2/agent/status` | Agent system status |

### Chat Endpoints (Legacy)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/chat/with-file` | Chat with file upload |
| `POST` | `/api/chat/image` | Generate image |
| `GET` | `/api/chat/stores` | Get uploaded stores |

### Report Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/reports/tapestry/generate` | Generate PDF report |
| `POST` | `/api/reports/batch-export` | Batch PDF export |

### Knowledge Base Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/kb/search` | Search documents |
| `POST` | `/api/kb/documents` | Upload document |
| `DELETE` | `/api/kb/documents/{id}` | Delete document |

### Session Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/sessions` | List sessions |
| `GET` | `/api/sessions/{id}` | Get session |
| `DELETE` | `/api/sessions/{id}` | Delete session |

## Request Format

### Headers

```http
Content-Type: application/json
Authorization: Bearer <jwt_token>
```

### Body

All POST requests accept JSON:

```json
{
  "message": "Your request",
  "options": {
    "key": "value"
  }
}
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    "response": "...",
    "metadata": {}
  }
}
```

### Error Response

```json
{
  "detail": "Error message",
  "error_code": "ERROR_CODE",
  "status_code": 400
}
```

## Streaming (SSE)

For real-time updates, use the streaming endpoint:

```bash
curl -N -X POST /api/v2/agent/process/stream \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "Generate a report..."}'
```

Events are formatted as Server-Sent Events:

```
event: status
data: {"message": "Processing", "progress": 10}

event: tool_call
data: {"tool": "geocode", "input": {...}}

event: complete
data: {"response": "...", "files_created": [...]}
```

## Rate Limiting

| Tier | Requests/Minute | Requests/Day |
|------|-----------------|--------------|
| Free | 20 | 500 |
| Pro | 60 | 5,000 |
| Enterprise | Custom | Custom |

Rate limit headers:

```http
X-RateLimit-Limit: 20
X-RateLimit-Remaining: 15
X-RateLimit-Reset: 1702300000
```

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `AUTH_REQUIRED` | 401 | Missing or invalid token |
| `AUTH_EXPIRED` | 401 | Token has expired |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `RATE_LIMITED` | 429 | Too many requests |
| `VALIDATION_ERROR` | 422 | Invalid request data |
| `INTERNAL_ERROR` | 500 | Server error |

## SDKs

Official SDKs (coming soon):
- JavaScript/TypeScript
- Python

## OpenAPI Specification

Interactive API documentation:

- **Swagger UI**: `/docs`
- **ReDoc**: `/redoc`
- **OpenAPI JSON**: `/openapi.json`

## Next Steps

- [Authentication](/docs/api/authentication) - Auth flow details
- [Agent V2 API](/docs/api/endpoints/agent-v2) - Main agent endpoint
- [Error Handling](/docs/api/errors) - Error codes and handling
