---
sidebar_position: 1
title: Chat API
description: Legacy chat endpoints for AI conversation
---

# Chat API

Legacy chat endpoints for AI conversation. For new integrations, consider using [Agent V2 API](/docs/api/endpoints/agent-v2).

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/chat/with-file` | Chat with optional file upload |
| `POST` | `/api/chat/image` | Generate an image |
| `GET` | `/api/chat/stores` | Get uploaded stores |
| `GET` | `/api/chat/history` | Get chat history |

---

## Chat with File

Send a message with optional file attachment.

<span class="api-method api-method--post">POST</span> `/api/chat/with-file`

### Request

**Content-Type**: `multipart/form-data`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `message` | string | Yes | User message |
| `file` | file | No | Excel/CSV file |
| `session_id` | string | No | Continue existing session |
| `use_knowledge_base` | boolean | No | Search KB (default: true) |

### Response

```json
{
  "response": "Based on your data, the top segment is...",
  "sources": ["Knowledge Base: Document 1"],
  "stores_detected": [
    {
      "name": "Store #1",
      "address": "123 Main St, Dallas, TX",
      "city": "Dallas",
      "state": "TX"
    }
  ],
  "session_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Example

```bash
# With file
curl -X POST /api/chat/with-file \
  -H "Authorization: Bearer TOKEN" \
  -F "message=What are the demographics for my stores?" \
  -F "file=@stores.xlsx"

# Without file
curl -X POST /api/chat/with-file \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is Tapestry segmentation?",
    "use_knowledge_base": true
  }'
```

### JavaScript Example

```javascript
async function chatWithFile(message, file) {
  const formData = new FormData();
  formData.append('message', message);
  if (file) {
    formData.append('file', file);
  }

  const response = await fetch('/api/chat/with-file', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  return response.json();
}

// Usage
const result = await chatWithFile(
  'Analyze my store data',
  document.getElementById('fileInput').files[0]
);
```

---

## Generate Image

Create an AI-generated marketing image.

<span class="api-method api-method--post">POST</span> `/api/chat/image`

### Request Body

```json
{
  "prompt": "string (required)",
  "store_name": "string (optional)",
  "segment_code": "string (optional)",
  "style": "string (optional)"
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `prompt` | string | Yes | Image description |
| `store_name` | string | No | Store for context |
| `segment_code` | string | No | Tapestry segment (e.g., "3B") |
| `style` | string | No | Visual style |

### Response

```json
{
  "image_url": "/reports/marketing_abc123.png",
  "prompt_used": "Modern coffee shop with warm lighting...",
  "generation_time_ms": 8500
}
```

### Example

```bash
curl -X POST /api/chat/image \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Modern coffee shop with warm lighting and young professionals",
    "style": "professional"
  }'
```

### Supported Styles

| Style | Description |
|-------|-------------|
| `professional` | Clean, business-appropriate |
| `lifestyle` | Casual, relatable |
| `minimal` | Simple, clean design |
| `vibrant` | Colorful, energetic |
| `luxury` | Premium, sophisticated |

---

## Get Uploaded Stores

Retrieve stores from the current session.

<span class="api-method api-method--get">GET</span> `/api/chat/stores`

### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `session_id` | string | Session ID |

### Response

```json
{
  "stores": [
    {
      "id": 1,
      "name": "Store #1",
      "address": "123 Main St",
      "city": "Dallas",
      "state": "TX",
      "zip": "75201",
      "latitude": 32.7767,
      "longitude": -96.7970
    },
    {
      "id": 2,
      "name": "Store #2",
      "address": "456 Oak Ave",
      "city": "Austin",
      "state": "TX",
      "zip": "78701",
      "latitude": 30.2672,
      "longitude": -97.7431
    }
  ],
  "count": 2
}
```

### Example

```bash
curl "/api/chat/stores?session_id=abc123" \
  -H "Authorization: Bearer TOKEN"
```

---

## Get Chat History

Retrieve conversation history for a session.

<span class="api-method api-method--get">GET</span> `/api/chat/history`

### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `session_id` | string | Session ID |
| `limit` | number | Max messages (default: 50) |
| `offset` | number | Skip messages (default: 0) |

### Response

```json
{
  "messages": [
    {
      "id": "msg_1",
      "role": "user",
      "content": "What are the demographics for my Dallas store?",
      "timestamp": "2024-12-11T10:00:00Z"
    },
    {
      "id": "msg_2",
      "role": "assistant",
      "content": "Based on the Tapestry analysis...",
      "timestamp": "2024-12-11T10:00:05Z",
      "sources": ["ArcGIS Tapestry"]
    }
  ],
  "total": 2,
  "session_id": "abc123"
}
```

---

## Streaming Response

The chat endpoint supports streaming via the `stream` parameter:

### Request

```json
{
  "message": "Tell me about Tapestry segmentation",
  "stream": true
}
```

### Response (SSE)

```
data: {"token": "Tapestry"}
data: {"token": " segmentation"}
data: {"token": " is"}
data: {"token": " a"}
data: {"token": " geodemographic"}
data: {"token": "..."}
data: [DONE]
```

### JavaScript Example

```javascript
async function streamChat(message) {
  const response = await fetch('/api/chat/with-file', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message, stream: true })
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let result = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n');

    for (const line of lines) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data === '[DONE]') continue;

        const parsed = JSON.parse(data);
        result += parsed.token;
        updateUI(result); // Update UI with accumulated text
      }
    }
  }

  return result;
}
```

---

## Migration to Agent V2

The Agent V2 API provides:
- Better task classification
- Real-time transparency (tool calls visible)
- Structured actions and file outputs
- Session management

### Before (Chat API)

```bash
curl -X POST /api/chat/with-file \
  -d '{"message": "Generate a report for Dallas"}'
```

### After (Agent V2)

```bash
curl -X POST /api/v2/agent/process \
  -d '{"message": "Generate a report for Dallas"}'
```

The response includes `actions_taken` showing exactly what tools were used.

---

## Related Documentation

- [Agent V2 API](/docs/api/endpoints/agent-v2) - Recommended for new integrations
- [Chat Interface Guide](/docs/guides/chat-interface) - Using the chat UI
- [Authentication](/docs/api/authentication) - Auth flow
