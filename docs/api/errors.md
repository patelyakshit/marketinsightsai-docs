---
sidebar_position: 5
title: Error Handling
description: API error codes and how to handle them
---

# Error Handling

Learn how to handle errors from the MarketInsightsAI API.

## Error Response Format

All errors follow a consistent format:

```json
{
  "detail": "Human-readable error message",
  "error_code": "MACHINE_READABLE_CODE",
  "status_code": 400
}
```

Some errors include additional context:

```json
{
  "detail": "Validation failed",
  "error_code": "VALIDATION_ERROR",
  "status_code": 422,
  "errors": [
    {
      "field": "message",
      "message": "Field is required"
    }
  ]
}
```

## HTTP Status Codes

| Code | Meaning | Common Causes |
|------|---------|---------------|
| `400` | Bad Request | Invalid parameters, malformed JSON |
| `401` | Unauthorized | Missing/invalid/expired token |
| `403` | Forbidden | Insufficient permissions |
| `404` | Not Found | Resource doesn't exist |
| `409` | Conflict | Resource already exists |
| `413` | Payload Too Large | File too large |
| `422` | Unprocessable Entity | Validation errors |
| `429` | Too Many Requests | Rate limit exceeded |
| `500` | Internal Server Error | Server-side error |
| `503` | Service Unavailable | Maintenance/overload |

## Error Codes Reference

### Authentication Errors

| Code | HTTP | Description |
|------|------|-------------|
| `AUTH_REQUIRED` | 401 | No authentication token provided |
| `AUTH_INVALID_TOKEN` | 401 | Token is malformed or invalid |
| `AUTH_EXPIRED` | 401 | Token has expired |
| `AUTH_INVALID_GOOGLE` | 401 | Invalid Google OAuth token |
| `FORBIDDEN` | 403 | User lacks permission |

### Validation Errors

| Code | HTTP | Description |
|------|------|-------------|
| `VALIDATION_ERROR` | 422 | Request validation failed |
| `MISSING_FIELD` | 422 | Required field not provided |
| `INVALID_FORMAT` | 422 | Field format is invalid |
| `INVALID_VALUE` | 422 | Field value out of range |

### Resource Errors

| Code | HTTP | Description |
|------|------|-------------|
| `NOT_FOUND` | 404 | Resource not found |
| `ALREADY_EXISTS` | 409 | Resource already exists |
| `SESSION_EXPIRED` | 410 | Session has expired |

### Processing Errors

| Code | HTTP | Description |
|------|------|-------------|
| `GEOCODE_FAILED` | 400 | Address geocoding failed |
| `NO_DATA` | 404 | No data available for location |
| `GENERATION_ERROR` | 500 | Content generation failed |
| `PROCESSING_ERROR` | 500 | Request processing failed |
| `TOOL_ERROR` | 500 | Tool execution failed |

### Rate Limiting

| Code | HTTP | Description |
|------|------|-------------|
| `RATE_LIMITED` | 429 | Too many requests |
| `QUOTA_EXCEEDED` | 429 | Usage quota exceeded |

### File Errors

| Code | HTTP | Description |
|------|------|-------------|
| `FILE_TOO_LARGE` | 413 | File exceeds size limit |
| `UNSUPPORTED_TYPE` | 400 | File type not supported |
| `FILE_PARSE_ERROR` | 400 | Could not parse file |

### External Service Errors

| Code | HTTP | Description |
|------|------|-------------|
| `OPENAI_ERROR` | 502 | OpenAI API error |
| `ARCGIS_ERROR` | 502 | ArcGIS API error |
| `GOOGLE_ERROR` | 502 | Google API error |

## Handling Errors

### JavaScript Example

```javascript
async function apiRequest(endpoint, options) {
  try {
    const response = await fetch(endpoint, options);

    if (!response.ok) {
      const error = await response.json();
      throw new ApiError(error);
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      handleApiError(error);
    } else {
      handleNetworkError(error);
    }
    throw error;
  }
}

class ApiError extends Error {
  constructor({ detail, error_code, status_code, errors }) {
    super(detail);
    this.code = error_code;
    this.status = status_code;
    this.errors = errors;
  }
}

function handleApiError(error) {
  switch (error.code) {
    case 'AUTH_EXPIRED':
      // Refresh authentication
      refreshAuth();
      break;

    case 'RATE_LIMITED':
      // Wait and retry
      const retryAfter = error.retry_after || 60;
      scheduleRetry(retryAfter);
      break;

    case 'VALIDATION_ERROR':
      // Show field errors
      showValidationErrors(error.errors);
      break;

    default:
      // Show generic error
      showError(error.message);
  }
}
```

### Python Example

```python
import requests
from typing import Optional

class ApiError(Exception):
    def __init__(self, detail: str, code: str, status: int, errors: Optional[list] = None):
        super().__init__(detail)
        self.code = code
        self.status = status
        self.errors = errors or []

def api_request(endpoint: str, **kwargs) -> dict:
    response = requests.request(**kwargs, url=endpoint)

    if not response.ok:
        error_data = response.json()
        raise ApiError(
            detail=error_data.get('detail', 'Unknown error'),
            code=error_data.get('error_code', 'UNKNOWN'),
            status=response.status_code,
            errors=error_data.get('errors')
        )

    return response.json()

# Usage with error handling
try:
    result = api_request(
        '/api/v2/agent/process',
        method='POST',
        json={'message': 'Hello'},
        headers={'Authorization': f'Bearer {token}'}
    )
except ApiError as e:
    if e.code == 'AUTH_EXPIRED':
        refresh_token()
        # Retry request
    elif e.code == 'RATE_LIMITED':
        time.sleep(60)
        # Retry request
    else:
        print(f"Error: {e}")
```

## Retry Logic

### Retryable Errors

These errors are safe to retry:

| Code | Retry Strategy |
|------|----------------|
| `RATE_LIMITED` | Wait for `Retry-After` header |
| `503` | Exponential backoff |
| `OPENAI_ERROR` | Retry with backoff |
| `ARCGIS_ERROR` | Retry with backoff |

### Non-Retryable Errors

These errors should not be automatically retried:

| Code | Action |
|------|--------|
| `AUTH_EXPIRED` | Re-authenticate |
| `VALIDATION_ERROR` | Fix request |
| `NOT_FOUND` | Resource doesn't exist |
| `FORBIDDEN` | Check permissions |

### Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (!isRetryable(error) || i === maxRetries - 1) {
        throw error;
      }

      const delay = Math.min(1000 * Math.pow(2, i), 30000);
      await sleep(delay);
    }
  }
}

function isRetryable(error) {
  return ['RATE_LIMITED', 'OPENAI_ERROR', 'ARCGIS_ERROR'].includes(error.code)
    || error.status >= 500;
}
```

## Rate Limit Headers

When rate limited, check these headers:

```http
X-RateLimit-Limit: 20
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1702300000
Retry-After: 60
```

| Header | Description |
|--------|-------------|
| `X-RateLimit-Limit` | Requests allowed per window |
| `X-RateLimit-Remaining` | Requests remaining |
| `X-RateLimit-Reset` | Unix timestamp when limit resets |
| `Retry-After` | Seconds to wait before retry |

## Debugging

### Request ID

All responses include a request ID:

```http
X-Request-Id: req_abc123xyz
```

Include this when reporting issues.

### Verbose Errors

In development, errors may include additional details:

```json
{
  "detail": "Processing failed",
  "error_code": "PROCESSING_ERROR",
  "status_code": 500,
  "debug": {
    "request_id": "req_abc123",
    "timestamp": "2024-12-11T10:30:00Z",
    "trace": "..."
  }
}
```

:::warning
Debug information is only included in development environments.
:::

---

## Related Documentation

- [API Overview](/docs/api/overview) - API basics
- [Authentication](/docs/api/authentication) - Auth flow
- [Agent V2 API](/docs/api/endpoints/agent-v2) - Main endpoint
