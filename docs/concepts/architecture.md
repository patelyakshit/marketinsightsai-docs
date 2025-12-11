---
sidebar_position: 1
title: System Architecture
description: Understanding MarketInsightsAI's technical architecture
---

# System Architecture

MarketInsightsAI is built as a modern, scalable platform with clear separation between frontend and backend.

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                               │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    React Frontend                            │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐ │    │
│  │  │ AI Chat  │  │   Map    │  │ Reports  │  │   Studio     │ │    │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘ │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
│                    REST API / SSE / WebSocket                        │
└──────────────────────────────┼──────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                           API LAYER                                  │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    FastAPI Backend                           │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐ │    │
│  │  │  Auth    │  │   Chat   │  │ Reports  │  │  Agent V2    │ │    │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘ │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
└──────────────────────────────┼──────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                         SERVICE LAYER                                │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                     Agent System                              │   │
│  │  ┌────────────┐  ┌─────────┐  ┌──────────┐  ┌─────────────┐  │   │
│  │  │Orchestrator│→ │ Planner │→ │ Executor │→ │  Verifier   │  │   │
│  │  └────────────┘  └─────────┘  └──────────┘  └─────────────┘  │   │
│  └──────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                     Tool Registry                             │   │
│  │  [GIS Tools] [Data Tools] [Generate Tools] [System Tools]    │   │
│  └──────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   Business Services                           │   │
│  │  [AI Service] [Tapestry Service] [KB Service] [Auth Service] │   │
│  └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                          DATA LAYER                                  │
│  ┌───────────────┐  ┌────────────────┐  ┌───────────────────────┐   │
│  │   Supabase    │  │     Redis      │  │    File Storage       │   │
│  │  PostgreSQL   │  │   (Caching)    │  │    (Reports/Images)   │   │
│  │  + pgvector   │  │                │  │                       │   │
│  └───────────────┘  └────────────────┘  └───────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                      EXTERNAL SERVICES                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                  │
│  │   OpenAI    │  │   Google    │  │   ArcGIS    │                  │
│  │   GPT-4o    │  │   Gemini    │  │    APIs     │                  │
│  └─────────────┘  └─────────────┘  └─────────────┘                  │
└─────────────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 5.9 | Type safety |
| Vite | 7 | Build tooling |
| Tailwind CSS | 4 | Styling |
| TanStack Query | 5 | Data fetching |
| React Router | 7 | Routing |
| ArcGIS Maps SDK | 4.34 | Map visualization |

### Directory Structure

```
src/
├── app/
│   ├── layout/
│   │   ├── AppLayout.tsx      # Main layout with sidebar
│   │   └── Sidebar.tsx        # Navigation
│   └── routes/
│       ├── AiChat/            # Main chat interface
│       ├── TapestryReport/    # Report viewing
│       ├── KnowledgeBase/     # KB management
│       └── MarketingStudio/   # Content creation
├── shared/
│   ├── components/
│   │   ├── ui/                # Base components
│   │   └── agent/             # Agent transparency UI
│   ├── hooks/                 # Custom hooks
│   ├── types/                 # TypeScript definitions
│   └── contexts/              # React contexts
└── main.tsx                   # Entry point
```

### State Management

- **TanStack Query**: Server state (API data)
- **React Context**: Client state (auth, preferences)
- **Local State**: Component-specific state

## Backend Architecture

### Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.12+ | Runtime |
| FastAPI | 0.115 | API framework |
| SQLAlchemy | 2.x | Async ORM |
| Pydantic | 2.x | Validation |
| OpenAI SDK | 1.x | AI integration |

### Directory Structure

```
app/
├── api/                       # API endpoints
│   ├── auth.py               # Authentication
│   ├── chat.py               # Legacy chat
│   ├── agent_v2.py           # New agent system
│   ├── reports.py            # Report generation
│   └── ...
├── services/                  # Business logic
│   ├── ai_service.py         # AI operations
│   ├── tapestry_service.py   # PDF generation
│   ├── esri_service.py       # ArcGIS integration
│   └── tools/                # Tool registry
│       ├── registry.py
│       ├── gis_tools.py
│       ├── data_tools.py
│       └── generate_tools.py
├── agents/                    # Agent classes
│   ├── base.py
│   ├── orchestrator.py
│   ├── planner.py
│   └── executor.py
├── db/                        # Database
│   ├── database.py
│   └── models.py
└── main.py                    # Application entry
```

## Data Flow

### Chat Request Flow

```
1. User sends message
        │
        ▼
2. Frontend → POST /api/v2/agent/process
        │
        ▼
3. Agent V2 classifies request
   ┌─────────────────────────────────┐
   │ chat | tapestry | marketing |   │
   │ image | map | research          │
   └─────────────────────────────────┘
        │
        ▼
4. Orchestrator creates execution plan
        │
        ▼
5. Executor runs tools
   ┌────────────────────────────────┐
   │ geocode → get_tapestry →       │
   │ generate_report                 │
   └────────────────────────────────┘
        │
        ▼
6. Results compiled and returned
        │
        ▼
7. Frontend displays response
```

### Streaming Flow (SSE)

```
1. User sends message
        │
        ▼
2. Frontend → POST /api/v2/agent/process/stream
        │
        ▼
3. Server opens SSE connection
        │
        ▼
4. Events stream to client:
   ┌─────────────────────────────────┐
   │ event: status                   │
   │ data: {"message": "Planning"}   │
   │                                 │
   │ event: tool_call                │
   │ data: {"tool": "geocode"}       │
   │                                 │
   │ event: tool_result              │
   │ data: {"success": true}         │
   │                                 │
   │ event: complete                 │
   │ data: {"response": "..."}       │
   └─────────────────────────────────┘
        │
        ▼
5. Frontend updates UI in real-time
```

## Database Schema

### Core Tables

```sql
-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    name VARCHAR,
    picture VARCHAR,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Chat Sessions
CREATE TABLE chat_sessions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    title VARCHAR,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Chat Messages
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY,
    session_id UUID REFERENCES chat_sessions(id),
    role VARCHAR NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP
);

-- Knowledge Base Documents
CREATE TABLE kb_documents (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    title VARCHAR NOT NULL,
    content TEXT,
    embedding VECTOR(1536),  -- pgvector
    metadata JSONB,
    created_at TIMESTAMP
);
```

## Security

### Authentication Flow

```
1. User clicks "Sign in with Google"
        │
        ▼
2. Google OAuth returns token
        │
        ▼
3. Frontend → POST /api/auth/google
        │
        ▼
4. Backend validates Google token
        │
        ▼
5. Backend creates/updates user
        │
        ▼
6. Backend returns JWT token
        │
        ▼
7. Frontend stores JWT
        │
        ▼
8. All subsequent requests include:
   Authorization: Bearer <jwt>
```

### API Security

- **JWT Authentication**: All protected endpoints
- **Rate Limiting**: Per-user and per-endpoint limits
- **CORS**: Restricted to allowed origins
- **Input Validation**: Pydantic schemas

## Deployment

### Infrastructure

| Component | Platform | Notes |
|-----------|----------|-------|
| Frontend | Vercel | Auto-deploy from `main` |
| Backend | Railway | Auto-deploy from `prod` |
| Database | Supabase | Managed PostgreSQL |
| Monitoring | Sentry | Error tracking |

### CI/CD Pipeline

```
GitHub Push
    │
    ├── Frontend (Vercel)
    │   └── dev → main → Deploy
    │
    └── Backend (Railway)
        └── dev → main → prod → Deploy
```

## Scalability Considerations

### Current State

- Single backend instance
- In-memory task queue
- Local file storage for reports

### Future Improvements

- Redis for caching and pub/sub
- Celery for background tasks
- S3/Supabase Storage for files
- Horizontal scaling with load balancer

## Related Documentation

- [Agent System](/docs/concepts/agent-system) - Multi-agent architecture
- [Tool Registry](/docs/concepts/tool-registry) - Available tools
- [API Overview](/docs/api/overview) - API documentation
