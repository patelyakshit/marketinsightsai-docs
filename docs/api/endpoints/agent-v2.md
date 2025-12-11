---
sidebar_position: 2
title: Agent V2 API
description: Unified agent processing endpoint with streaming support
---

# Agent V2 API

The Agent V2 API is the recommended way to interact with MarketInsightsAI. It provides unified request processing with real-time transparency.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v2/agent/process` | Process request (JSON response) |
| `POST` | `/api/v2/agent/process/stream` | Process with SSE streaming |
| `GET` | `/api/v2/agent/tools` | List available tools |
| `GET` | `/api/v2/agent/tools/{name}` | Get tool details |
| `POST` | `/api/v2/agent/tools/{name}/execute` | Execute tool directly |
| `GET` | `/api/v2/agent/status` | System status |

---

## Process Request

Process a user request through the agent system.

<span class="api-method api-method--post">POST</span> `/api/v2/agent/process`

### Request Body

```json
{
  "message": "string (required)",
  "session_id": "string (optional)",
  "file_content": "string (optional, base64)",
  "file_name": "string (optional)",
  "file_type": "string (optional)",
  "context": "object (optional)",
  "stream": false,
  "use_agent_system": true
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `message` | string | Yes | User message to process |
| `session_id` | string | No | Existing session ID (creates new if omitted) |
| `file_content` | string | No | Base64-encoded file content |
| `file_name` | string | No | Name of uploaded file |
| `file_type` | string | No | MIME type of file |
| `context` | object | No | Additional context for processing |
| `stream` | boolean | No | Ignored (use stream endpoint) |
| `use_agent_system` | boolean | No | Use agent system (default: true) |

### Response

```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "message_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "response": "Based on the demographic analysis...",
  "sources": ["ArcGIS Tapestry Segmentation"],
  "actions_taken": [
    {
      "tool": "geocode",
      "input": {"address": "123 Main St, Dallas, TX"},
      "output": {"lat": 32.77, "lng": -96.79},
      "success": true,
      "duration_ms": 245
    }
  ],
  "files_created": [
    {
      "type": "report",
      "url": "/reports/tapestry_123.pdf",
      "name": "Tapestry Report"
    }
  ],
  "execution_time_ms": 2450,
  "token_usage": {
    "input_tokens": 150,
    "output_tokens": 500,
    "cost_usd": 0.0012
  },
  "error": null
}
```

### Example

```bash
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/process \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What are the demographics at 123 Main St, Dallas, TX?"
  }'
```

---

## Process Request (Streaming)

Process with Server-Sent Events for real-time updates.

<span class="api-method api-method--post">POST</span> `/api/v2/agent/process/stream`

### Request Body

Same as `/process` endpoint.

### Response

Server-Sent Events stream:

```
event: status
data: {"session_id": "abc123", "message": "Processing started", "timestamp": "2024-12-11T10:30:00Z"}

event: status
data: {"message": "Tools initialized", "tool_count": 15}

event: status
data: {"message": "Request classified as: tapestry", "classification": {"task_type": "tapestry", "confidence": 0.95}}

event: chunk
data: {"text": "Based on the demographic analysis"}

event: chunk
data: {"text": " for 123 Main St, Dallas..."}

event: complete
data: {"session_id": "abc123", "response": "...", "actions_taken": [...], "files_created": [...]}
```

### Event Types

| Event | Description |
|-------|-------------|
| `status` | Progress updates |
| `action` | Tool execution events |
| `chunk` | Response text chunks |
| `complete` | Final response |
| `error` | Error messages |

### Example (JavaScript)

```javascript
const eventSource = new EventSource(
  'https://api.marketinsightsai.com/api/v2/agent/process/stream',
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message: 'Generate a report...' })
  }
);

// Note: EventSource doesn't support POST natively
// Use a library like sse.js or fetch with streaming:

async function streamRequest(message) {
  const response = await fetch('/api/v2/agent/process/stream', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message })
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const text = decoder.decode(value);
    const lines = text.split('\n');

    for (const line of lines) {
      if (line.startsWith('event:')) {
        const eventType = line.replace('event:', '').trim();
        console.log('Event:', eventType);
      }
      if (line.startsWith('data:')) {
        const data = JSON.parse(line.replace('data:', '').trim());
        console.log('Data:', data);
      }
    }
  }
}
```

---

## List Tools

Get all available tools in the agent system.

<span class="api-method api-method--get">GET</span> `/api/v2/agent/tools`

### Response

```json
{
  "tools": [
    {
      "name": "geocode",
      "category": "gis",
      "description": "Convert address to coordinates",
      "parameters": {
        "address": {
          "type": "string",
          "description": "Address to geocode",
          "required": true
        },
        "max_results": {
          "type": "number",
          "description": "Maximum results",
          "required": false,
          "default": 1
        }
      }
    }
  ],
  "count": 15,
  "categories": {
    "gis": 5,
    "data": 5,
    "generate": 4,
    "system": 2
  }
}
```

### Example

```bash
curl https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/tools \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Get Tool Info

Get details about a specific tool.

<span class="api-method api-method--get">GET</span> `/api/v2/agent/tools/{tool_name}`

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `tool_name` | string | Name of the tool |

### Response

```json
{
  "name": "geocode",
  "category": "gis",
  "description": "Convert address to coordinates",
  "parameters": {
    "address": {
      "type": "string",
      "description": "Address to geocode",
      "required": true
    }
  },
  "examples": [
    {
      "input": {"address": "123 Main St, Dallas, TX"},
      "output": {"lat": 32.77, "lng": -96.79}
    }
  ]
}
```

### Example

```bash
curl https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/tools/geocode \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Execute Tool Directly

Execute a tool without going through the agent pipeline.

<span class="api-method api-method--post">POST</span> `/api/v2/agent/tools/{tool_name}/execute`

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `tool_name` | string | Name of the tool |

### Request Body

Tool-specific arguments as JSON object.

### Response

```json
{
  "success": true,
  "tool": "geocode",
  "result": {
    "locations": [
      {
        "address": "123 Main St, Dallas, TX 75201",
        "latitude": 32.7767,
        "longitude": -96.7970,
        "score": 100
      }
    ]
  },
  "duration_ms": 245,
  "timestamp": "2024-12-11T10:30:00Z"
}
```

### Example

```bash
curl -X POST https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/tools/geocode/execute \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "address": "123 Main St, Dallas, TX"
  }'
```

---

## System Status

Get agent system health status.

<span class="api-method api-method--get">GET</span> `/api/v2/agent/status`

### Response

```json
{
  "healthy": true,
  "tools_registered": 15,
  "active_sessions": 42,
  "version": "2.0.0"
}
```

### Example

```bash
curl https://marketinsightsai-backend-production.up.railway.app/api/v2/agent/status
```

---

## Task Classification

The agent system automatically classifies requests:

| Type | Triggers | Processing |
|------|----------|------------|
| `chat` | General questions | Direct AI response |
| `tapestry` | "report", "demographics" | Report generation |
| `marketing` | "marketing", "campaign" | Content creation |
| `image` | "generate image" | Image generation |
| `map` | "where is", "location" | Geocoding |
| `research` | "research", "find" | Web + KB search |

---

## Error Responses

### Validation Error

```json
{
  "detail": "message is required",
  "error_code": "VALIDATION_ERROR",
  "status_code": 422
}
```

### Tool Not Found

```json
{
  "detail": "Tool 'invalid_tool' not found",
  "error_code": "NOT_FOUND",
  "status_code": 404
}
```

### Processing Error

```json
{
  "detail": "Failed to process request",
  "error_code": "PROCESSING_ERROR",
  "status_code": 500,
  "session_id": "abc123",
  "message_id": "xyz789"
}
```

---

## Related Documentation

- [Tool Registry](/docs/concepts/tool-registry) - Available tools
- [Agent System](/docs/concepts/agent-system) - Architecture
- [Authentication](/docs/api/authentication) - Auth flow
