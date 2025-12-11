---
sidebar_position: 5
title: Sessions API
description: Manage chat sessions and conversation history
---

# Sessions API

Manage chat sessions and retrieve conversation history.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/sessions` | List sessions |
| `POST` | `/api/sessions` | Create session |
| `GET` | `/api/sessions/{id}` | Get session |
| `PATCH` | `/api/sessions/{id}` | Update session |
| `DELETE` | `/api/sessions/{id}` | Delete session |
| `GET` | `/api/sessions/{id}/events` | Get session events |
| `GET` | `/api/sessions/{id}/goals` | Get session goals |

---

## List Sessions

Get all sessions for the current user.

<span class="api-method api-method--get">GET</span> `/api/sessions`

### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | Filter by status: active, paused, completed, expired |
| `limit` | number | Max results (default: 20) |
| `offset` | number | Skip results (default: 0) |

### Response

```json
{
  "sessions": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Dallas Store Analysis",
      "status": "active",
      "context_window_used": 4500,
      "total_tokens_used": 12500,
      "total_cost": 0.025,
      "created_at": "2024-12-11T10:00:00Z",
      "updated_at": "2024-12-11T11:30:00Z",
      "last_activity_at": "2024-12-11T11:30:00Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}
```

### Example

```bash
curl "/api/sessions?status=active&limit=10" \
  -H "Authorization: Bearer TOKEN"
```

---

## Create Session

Create a new chat session.

<span class="api-method api-method--post">POST</span> `/api/sessions`

### Request Body

```json
{
  "title": "string (optional)",
  "folder_id": "string (optional)"
}
```

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": null,
  "status": "active",
  "folder_id": null,
  "context_window_used": 0,
  "total_tokens_used": 0,
  "total_cost": 0,
  "created_at": "2024-12-11T12:00:00Z",
  "updated_at": "2024-12-11T12:00:00Z",
  "last_activity_at": "2024-12-11T12:00:00Z",
  "expires_at": "2024-12-12T12:00:00Z"
}
```

---

## Get Session

Retrieve a specific session.

<span class="api-method api-method--get">GET</span> `/api/sessions/{id}`

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "user_abc123",
  "title": "Dallas Store Analysis",
  "status": "active",
  "folder_id": null,
  "context_window_used": 4500,
  "total_tokens_used": 12500,
  "total_cost": 0.025,
  "created_at": "2024-12-11T10:00:00Z",
  "updated_at": "2024-12-11T11:30:00Z",
  "last_activity_at": "2024-12-11T11:30:00Z",
  "expires_at": "2024-12-12T10:00:00Z"
}
```

---

## Update Session

Update session properties.

<span class="api-method api-method--put">PATCH</span> `/api/sessions/{id}`

### Request Body

```json
{
  "title": "string (optional)",
  "status": "string (optional)"
}
```

### Status Values

| Status | Description |
|--------|-------------|
| `active` | Session is active |
| `paused` | Session is paused |
| `completed` | Session is complete |

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Updated Title",
  "status": "active",
  "updated_at": "2024-12-11T12:30:00Z"
}
```

---

## Delete Session

Delete a session and all its data.

<span class="api-method api-method--delete">DELETE</span> `/api/sessions/{id}`

### Response

```json
{
  "success": true,
  "message": "Session deleted",
  "id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## Get Session Events

Retrieve all events in a session.

<span class="api-method api-method--get">GET</span> `/api/sessions/{id}/events`

### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `limit` | number | Max events (default: 100) |
| `offset` | number | Skip events (default: 0) |
| `event_type` | string | Filter by type |

### Response

```json
{
  "events": [
    {
      "id": "evt_1",
      "session_id": "session_abc",
      "sequence_num": 1,
      "event_type": "user",
      "content": {
        "message": "What are the demographics at 123 Main St?"
      },
      "token_count": 15,
      "cached_tokens": 0,
      "metadata": {},
      "created_at": "2024-12-11T10:00:00Z"
    },
    {
      "id": "evt_2",
      "session_id": "session_abc",
      "sequence_num": 2,
      "event_type": "action",
      "content": {
        "tool": "geocode",
        "input": {"address": "123 Main St"},
        "output": {"lat": 32.77, "lng": -96.79}
      },
      "token_count": 50,
      "cached_tokens": 10,
      "metadata": {"duration_ms": 245},
      "created_at": "2024-12-11T10:00:01Z"
    },
    {
      "id": "evt_3",
      "session_id": "session_abc",
      "sequence_num": 3,
      "event_type": "assistant",
      "content": {
        "message": "Based on the demographic analysis..."
      },
      "token_count": 200,
      "cached_tokens": 0,
      "metadata": {},
      "created_at": "2024-12-11T10:00:05Z"
    }
  ],
  "total": 3
}
```

### Event Types

| Type | Description |
|------|-------------|
| `user` | User message |
| `assistant` | AI response |
| `action` | Tool execution |
| `observation` | Tool result |
| `plan` | Execution plan |
| `error` | Error event |

---

## Get Session Goals

Retrieve goals/tasks for a session.

<span class="api-method api-method--get">GET</span> `/api/sessions/{id}/goals`

### Response

```json
{
  "goals": [
    {
      "id": "goal_1",
      "session_id": "session_abc",
      "goal_text": "Generate Tapestry report for Dallas store",
      "status": "completed",
      "priority": 1,
      "parent_goal_id": null,
      "created_at": "2024-12-11T10:00:00Z",
      "updated_at": "2024-12-11T10:00:30Z",
      "completed_at": "2024-12-11T10:00:30Z"
    }
  ],
  "total": 1
}
```

### Goal Status

| Status | Description |
|--------|-------------|
| `pending` | Not started |
| `in_progress` | Currently executing |
| `completed` | Successfully finished |
| `cancelled` | Cancelled by user |

---

## Session Usage

Get token usage for a session.

<span class="api-method api-method--get">GET</span> `/api/sessions/{id}/usage`

### Response

```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "total_tokens": 12500,
  "input_tokens": 2500,
  "output_tokens": 10000,
  "cached_tokens": 500,
  "estimated_cost": 0.025,
  "event_count": 15
}
```

---

## Session Lifecycle

```
┌─────────────────────────────────────────────────────────────┐
│                         ACTIVE                               │
│  - New messages can be sent                                 │
│  - Auto-expires after 24 hours of inactivity                │
└──────────────────────────┬──────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │   PAUSED    │ │  COMPLETED  │ │   EXPIRED   │
    │  (manual)   │ │  (manual)   │ │  (auto)     │
    └─────────────┘ └─────────────┘ └─────────────┘
           │               │
           └───────┬───────┘
                   ▼
            Can be resumed
            (status → active)
```

---

## Error Responses

### Session Not Found

```json
{
  "detail": "Session not found",
  "error_code": "NOT_FOUND",
  "status_code": 404
}
```

### Session Expired

```json
{
  "detail": "Session has expired",
  "error_code": "SESSION_EXPIRED",
  "status_code": 410
}
```

---

## Related Documentation

- [Agent V2 API](/docs/api/endpoints/agent-v2) - Process with sessions
- [Chat API](/docs/api/endpoints/chat) - Chat endpoints
- [Architecture](/docs/concepts/architecture) - System design
