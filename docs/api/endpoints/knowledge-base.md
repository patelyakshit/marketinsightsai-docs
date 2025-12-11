---
sidebar_position: 4
title: Knowledge Base API
description: Manage documents and search with vector embeddings
---

# Knowledge Base API

Upload documents and search using vector embeddings (pgvector).

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/kb/search` | Search documents |
| `POST` | `/api/kb/documents` | Upload document |
| `GET` | `/api/kb/documents` | List documents |
| `GET` | `/api/kb/documents/{id}` | Get document |
| `DELETE` | `/api/kb/documents/{id}` | Delete document |

---

## Search Documents

Semantic search across knowledge base documents.

<span class="api-method api-method--get">GET</span> `/api/kb/search`

### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `query` | string | Yes | Search query |
| `limit` | number | No | Max results (default: 5) |
| `threshold` | number | No | Similarity threshold 0-1 (default: 0.7) |

### Response

```json
{
  "results": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Tapestry Segmentation Guide",
      "content": "Tapestry segmentation classifies neighborhoods...",
      "score": 0.92,
      "metadata": {
        "source": "uploaded",
        "pages": 15
      }
    }
  ],
  "total": 1,
  "query": "what is tapestry"
}
```

### Example

```bash
curl "/api/kb/search?query=demographics%20analysis&limit=10" \
  -H "Authorization: Bearer TOKEN"
```

---

## Upload Document

Add a document to the knowledge base.

<span class="api-method api-method--post">POST</span> `/api/kb/documents`

### Request

**Content-Type**: `multipart/form-data`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | file | Yes | Document file |
| `title` | string | No | Custom title |
| `metadata` | JSON | No | Additional metadata |

### Supported File Types

| Type | Extensions | Max Size |
|------|------------|----------|
| PDF | `.pdf` | 10 MB |
| Text | `.txt`, `.md` | 5 MB |
| Word | `.docx` | 10 MB |
| Excel | `.xlsx` | 5 MB |

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Marketing Guide 2024",
  "content_preview": "This guide covers marketing strategies...",
  "chunk_count": 15,
  "status": "processed",
  "created_at": "2024-12-11T10:30:00Z"
}
```

### Example

```bash
curl -X POST /api/kb/documents \
  -H "Authorization: Bearer TOKEN" \
  -F "file=@marketing_guide.pdf" \
  -F "title=Marketing Guide 2024" \
  -F 'metadata={"category": "marketing", "year": 2024}'
```

---

## List Documents

Get all documents for the current user.

<span class="api-method api-method--get">GET</span> `/api/kb/documents`

### Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `limit` | number | Max results (default: 50) |
| `offset` | number | Skip results (default: 0) |
| `sort` | string | Sort by: created_at, title |

### Response

```json
{
  "documents": [
    {
      "id": "doc_1",
      "title": "Marketing Guide 2024",
      "chunk_count": 15,
      "created_at": "2024-12-11T10:30:00Z",
      "metadata": {"category": "marketing"}
    },
    {
      "id": "doc_2",
      "title": "Tapestry Reference",
      "chunk_count": 8,
      "created_at": "2024-12-10T15:00:00Z",
      "metadata": {"category": "reference"}
    }
  ],
  "total": 2,
  "limit": 50,
  "offset": 0
}
```

---

## Get Document

Retrieve a specific document.

<span class="api-method api-method--get">GET</span> `/api/kb/documents/{id}`

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Marketing Guide 2024",
  "content": "Full document content...",
  "chunk_count": 15,
  "metadata": {
    "category": "marketing",
    "source_file": "marketing_guide.pdf",
    "pages": 25
  },
  "created_at": "2024-12-11T10:30:00Z",
  "updated_at": "2024-12-11T10:30:00Z"
}
```

---

## Delete Document

Remove a document from the knowledge base.

<span class="api-method api-method--delete">DELETE</span> `/api/kb/documents/{id}`

### Response

```json
{
  "success": true,
  "message": "Document deleted",
  "id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## How It Works

### Document Processing

```
1. Upload document
       │
       ▼
2. Extract text (PyPDF, python-docx, etc.)
       │
       ▼
3. Split into chunks (500-1000 tokens each)
       │
       ▼
4. Generate embeddings (OpenAI text-embedding-3-small)
       │
       ▼
5. Store in PostgreSQL with pgvector
       │
       ▼
6. Ready for semantic search
```

### Semantic Search

```
1. Query received: "marketing strategies for millennials"
       │
       ▼
2. Generate query embedding
       │
       ▼
3. Find similar vectors using cosine similarity
       │
       ▼
4. Return chunks above threshold
       │
       ▼
5. Rank by relevance score
```

### Vector Similarity

We use **cosine similarity** for matching:

- **1.0** = Identical meaning
- **0.9+** = Very similar
- **0.7-0.9** = Related
- **< 0.7** = Not related (filtered out)

---

## Best Practices

### Document Quality

```
✅ Good documents:
- Clear, well-structured content
- Relevant to your use case
- Not too long (< 50 pages ideal)

❌ Avoid:
- Scanned images (no OCR yet)
- Heavily formatted tables
- Very short documents (< 1 page)
```

### Chunking Strategy

Documents are automatically split into chunks for better search:

| Document Size | Chunk Size | Overlap |
|---------------|------------|---------|
| < 5 pages | 500 tokens | 50 tokens |
| 5-20 pages | 750 tokens | 75 tokens |
| > 20 pages | 1000 tokens | 100 tokens |

### Search Tips

```
✅ Good queries:
- "What marketing channels work for young professionals?"
- "Demographic characteristics of suburban families"

❌ Poor queries:
- "marketing" (too vague)
- "What is the best..." (opinion-based)
```

---

## Integration with Chat

The knowledge base is automatically searched during chat:

```json
POST /api/chat/with-file
{
  "message": "What marketing strategies work for millennials?",
  "use_knowledge_base": true
}
```

Response includes KB sources:

```json
{
  "response": "Based on your marketing guide, millennials respond well to...",
  "sources": [
    "Knowledge Base: Marketing Guide 2024 (page 12)"
  ]
}
```

---

## Error Responses

### File Too Large

```json
{
  "detail": "File size exceeds maximum of 10MB",
  "error_code": "FILE_TOO_LARGE",
  "status_code": 413
}
```

### Unsupported File Type

```json
{
  "detail": "File type .xyz not supported",
  "error_code": "UNSUPPORTED_TYPE",
  "status_code": 400
}
```

### Document Not Found

```json
{
  "detail": "Document not found",
  "error_code": "NOT_FOUND",
  "status_code": 404
}
```

---

## Rate Limits

| Operation | Limit |
|-----------|-------|
| Search | 30/minute |
| Upload | 5/minute |
| Delete | 10/minute |

---

## Related Documentation

- [Chat Interface](/docs/guides/chat-interface) - Using KB in chat
- [Agent V2 API](/docs/api/endpoints/agent-v2) - KB search tool
- [Architecture](/docs/concepts/architecture) - System design
