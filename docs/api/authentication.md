---
sidebar_position: 2
title: Authentication
description: API authentication using Google OAuth and JWT
---

# Authentication

MarketInsightsAI uses **Google OAuth 2.0** for authentication and **JWT tokens** for API authorization.

## Authentication Flow

```
┌──────────────────────────────────────────────────────────────┐
│                        CLIENT APP                             │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ 1. User clicks "Sign in with Google"
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                     GOOGLE OAUTH                              │
│                                                               │
│  User authenticates and consents                              │
│  Google returns OAuth token                                   │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ 2. OAuth token
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                   MARKETINSIGHTSAI API                        │
│                                                               │
│  POST /api/auth/google                                        │
│  - Validates Google token                                     │
│  - Creates/updates user                                       │
│  - Returns JWT token                                          │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ 3. JWT token
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        CLIENT APP                             │
│                                                               │
│  Stores JWT token                                             │
│  Includes in subsequent requests:                             │
│  Authorization: Bearer <jwt_token>                            │
└──────────────────────────────────────────────────────────────┘
```

## Getting a Token

### Step 1: Google OAuth

Implement Google Sign-In in your application:

```javascript
// Using Google Identity Services
google.accounts.id.initialize({
  client_id: 'YOUR_GOOGLE_CLIENT_ID',
  callback: handleGoogleCallback
});

function handleGoogleCallback(response) {
  const googleToken = response.credential;
  // Send to MarketInsightsAI API
  exchangeToken(googleToken);
}
```

### Step 2: Exchange for JWT

```bash
POST /api/auth/google
Content-Type: application/json

{
  "token": "GOOGLE_OAUTH_TOKEN"
}
```

**Response** (Success):

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "expires_in": 86400,
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "name": "User Name",
    "picture": "https://lh3.googleusercontent.com/..."
  }
}
```

**Response** (Error):

```json
{
  "detail": "Invalid Google token",
  "error_code": "AUTH_INVALID_TOKEN",
  "status_code": 401
}
```

## Using the Token

Include the JWT in all authenticated requests:

```bash
curl https://api.marketinsightsai.com/api/v2/agent/process \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

### JavaScript Example

```javascript
const api = {
  baseUrl: 'https://marketinsightsai-backend-production.up.railway.app',
  token: null,

  setToken(token) {
    this.token = token;
  },

  async request(endpoint, options = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`,
        ...options.headers
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail);
    }

    return response.json();
  },

  async chat(message) {
    return this.request('/api/v2/agent/process', {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  }
};

// Usage
api.setToken('your_jwt_token');
const response = await api.chat('What are the demographics at 123 Main St?');
```

### Python Example

```python
import requests

class MarketInsightsAPI:
    def __init__(self, base_url: str = "https://marketinsightsai-backend-production.up.railway.app"):
        self.base_url = base_url
        self.token = None

    def set_token(self, token: str):
        self.token = token

    def _headers(self) -> dict:
        return {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {self.token}"
        }

    def chat(self, message: str) -> dict:
        response = requests.post(
            f"{self.base_url}/api/v2/agent/process",
            headers=self._headers(),
            json={"message": message}
        )
        response.raise_for_status()
        return response.json()

# Usage
api = MarketInsightsAPI()
api.set_token("your_jwt_token")
result = api.chat("Generate a report for Dallas, TX")
```

## Token Details

### JWT Structure

```
Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload:
{
  "sub": "user_id",
  "email": "user@example.com",
  "exp": 1702300000,
  "iat": 1702213600
}
```

### Token Expiration

| Property | Value |
|----------|-------|
| **Default TTL** | 24 hours |
| **Refresh** | Re-authenticate with Google |

### Handling Expiration

```javascript
async function makeRequest(endpoint, options) {
  try {
    return await api.request(endpoint, options);
  } catch (error) {
    if (error.status === 401 && error.error_code === 'AUTH_EXPIRED') {
      // Token expired, re-authenticate
      await refreshAuth();
      return await api.request(endpoint, options);
    }
    throw error;
  }
}
```

## Optional Authentication

Some endpoints support optional authentication:

| Endpoint | Without Auth | With Auth |
|----------|--------------|-----------|
| `/api/v2/agent/process` | Limited features | Full features |
| `/api/kb/search` | Public docs only | User docs included |

```bash
# Works without auth (limited)
curl -X POST /api/v2/agent/process \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'

# Works with auth (full features)
curl -X POST /api/v2/agent/process \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello"}'
```

## Security Best Practices

### Token Storage

```javascript
// ✅ Good: HttpOnly cookie (server-side)
// ✅ Good: Secure session storage (client-side)
sessionStorage.setItem('token', jwt);

// ❌ Bad: localStorage (XSS vulnerable)
localStorage.setItem('token', jwt);

// ❌ Bad: URL parameters
fetch(`/api/data?token=${jwt}`);
```

### Token Transmission

```javascript
// ✅ Good: Authorization header
headers: { 'Authorization': `Bearer ${token}` }

// ❌ Bad: Query parameter
fetch(`/api/data?access_token=${token}`)

// ❌ Bad: Request body for GET requests
```

### HTTPS Only

Always use HTTPS in production. The API rejects non-HTTPS requests.

## Error Responses

### Invalid Token

```json
{
  "detail": "Invalid or malformed token",
  "error_code": "AUTH_INVALID_TOKEN",
  "status_code": 401
}
```

### Expired Token

```json
{
  "detail": "Token has expired",
  "error_code": "AUTH_EXPIRED",
  "status_code": 401
}
```

### Missing Token

```json
{
  "detail": "Authentication required",
  "error_code": "AUTH_REQUIRED",
  "status_code": 401
}
```

## Related Documentation

- [API Overview](/docs/api/overview) - API basics
- [Error Handling](/docs/api/errors) - Error codes
- [Quick Start](/docs/guides/quick-start) - Getting started
