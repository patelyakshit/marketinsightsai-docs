---
sidebar_position: 2
title: Code Architecture
description: Understanding the codebase structure and patterns
---

# Code Architecture

Detailed guide to the MarketInsightsAI codebase structure and design patterns.

## Repository Structure

MarketInsightsAI consists of two separate repositories:

```
marketinsightsai/
├── marketinsightsai-backend/    # FastAPI backend
└── marketinsightsai-frontend/   # React frontend
```

## Backend Architecture

### Directory Structure

```
marketinsightsai-backend/
├── app/
│   ├── main.py                  # FastAPI application entry
│   ├── config.py                # Configuration management
│   │
│   ├── api/                     # API endpoints
│   │   ├── __init__.py
│   │   ├── auth.py              # Authentication endpoints
│   │   ├── chat.py              # Legacy chat endpoints
│   │   ├── agent_v2.py          # New agent system
│   │   ├── reports.py           # Report generation
│   │   ├── kb.py                # Knowledge base
│   │   ├── sessions.py          # Session management
│   │   └── deps.py              # Dependency injection
│   │
│   ├── services/                # Business logic
│   │   ├── ai_service.py        # OpenAI integration
│   │   ├── tapestry_service.py  # PDF generation
│   │   ├── esri_service.py      # ArcGIS integration
│   │   ├── kb_service.py        # Vector search
│   │   ├── auth_service.py      # JWT/OAuth
│   │   └── tools/               # Tool registry
│   │       ├── __init__.py
│   │       ├── registry.py
│   │       ├── gis_tools.py
│   │       ├── data_tools.py
│   │       └── generate_tools.py
│   │
│   ├── agents/                  # Agent classes
│   │   ├── base.py              # Base agent class
│   │   ├── orchestrator.py      # Request routing
│   │   ├── planner.py           # Task planning
│   │   └── executor.py          # Tool execution
│   │
│   ├── db/                      # Database
│   │   ├── database.py          # Connection management
│   │   └── models.py            # SQLAlchemy models
│   │
│   ├── models/                  # Pydantic schemas
│   │   └── schemas.py
│   │
│   └── utils/                   # Utilities
│       ├── datetime_utils.py
│       └── async_utils.py
│
├── reports/                     # Generated reports (gitignored)
├── tests/                       # Test files
├── requirements.txt             # Python dependencies
├── Dockerfile                   # Docker configuration
└── CLAUDE.md                    # AI assistant context
```

### Key Design Patterns

#### Dependency Injection

FastAPI's `Depends()` for shared resources:

```python
# app/api/deps.py
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with async_session() as session:
        yield session

async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db)
) -> User:
    # Validate token and return user
    pass

# Usage in endpoints
@router.post("/process")
async def process(
    request: Request,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    pass
```

#### Service Layer Pattern

Business logic separated from API handlers:

```python
# app/services/ai_service.py
class AIService:
    async def get_chat_response(self, message: str) -> tuple[str, list]:
        # Business logic here
        pass

# app/api/chat.py
@router.post("/with-file")
async def chat(request: ChatRequest, db: AsyncSession = Depends(get_db)):
    response, sources = await ai_service.get_chat_response(request.message)
    return {"response": response, "sources": sources}
```

#### Tool Registry Pattern

Centralized tool management:

```python
# app/services/tools/registry.py
class ToolRegistry:
    _tools: dict[str, ToolDefinition] = {}

    def register(self, tool: ToolDefinition):
        self._tools[tool.name] = tool

    async def execute(self, name: str, params: dict, context: dict):
        tool = self._tools[name]
        return await tool.handler(params, context)

# Global singleton
_registry = ToolRegistry()

def get_tool_registry() -> ToolRegistry:
    return _registry
```

### Configuration Management

```python
# app/config.py
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    app_name: str = "MarketInsightsAI API"
    debug: bool = False

    # Database
    database_url: str

    # OpenAI
    openai_api_key: str

    # Google
    google_client_id: str
    google_api_key: str | None = None

    class Config:
        env_file = ".env"

@lru_cache()
def get_settings() -> Settings:
    return Settings()
```

## Frontend Architecture

### Directory Structure

```
marketinsightsai-frontend/
├── src/
│   ├── main.tsx                 # Entry point
│   ├── App.tsx                  # Routes
│   │
│   ├── app/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx    # Main layout
│   │   │   └── Sidebar.tsx      # Navigation
│   │   │
│   │   └── routes/
│   │       ├── AiChat/
│   │       │   └── AiChatPage.tsx
│   │       ├── TapestryReport/
│   │       ├── KnowledgeBase/
│   │       └── MarketingStudio/
│   │
│   └── shared/
│       ├── components/
│       │   ├── ui/              # Base components
│       │   │   ├── Button.tsx
│       │   │   ├── Card.tsx
│       │   │   └── Input.tsx
│       │   └── agent/           # Agent UI components
│       │       ├── AgentWorkspacePanel.tsx
│       │       └── ToolCallCard.tsx
│       │
│       ├── hooks/
│       │   ├── useApi.ts        # API client
│       │   ├── useAgentEventStream.ts
│       │   └── index.ts
│       │
│       ├── types/
│       │   ├── index.ts         # Main types
│       │   └── agent.ts         # Agent types
│       │
│       └── contexts/
│           └── AuthContext.tsx
│
├── public/                      # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── CLAUDE.md
```

### Key Design Patterns

#### Custom Hooks

Encapsulate logic in reusable hooks:

```typescript
// src/shared/hooks/useApi.ts
export function useApi() {
  const { token } = useAuth();

  const request = useCallback(async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new ApiError(await response.json());
    }

    return response.json();
  }, [token]);

  return { request };
}
```

#### Context for Global State

```typescript
// src/shared/contexts/AuthContext.tsx
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (googleToken: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Implementation...

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be within AuthProvider');
  return context;
}
```

#### Component Composition

```typescript
// Composable components
function ChatMessage({ message, isUser }: ChatMessageProps) {
  return (
    <MessageBubble variant={isUser ? 'user' : 'assistant'}>
      <MessageContent content={message.content} />
      {message.sources && <SourceList sources={message.sources} />}
      {message.files && <FileList files={message.files} />}
    </MessageBubble>
  );
}

// Usage
function MessageList({ messages }: MessageListProps) {
  return (
    <div className="space-y-4">
      {messages.map(msg => (
        <ChatMessage key={msg.id} message={msg} isUser={msg.role === 'user'} />
      ))}
    </div>
  );
}
```

### Type Definitions

```typescript
// src/shared/types/index.ts
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  files?: FileAttachment[];
  timestamp: string;
}

export interface Store {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  latitude?: number;
  longitude?: number;
}

export interface TapestrySegment {
  code: string;
  name: string;
  percent: number;
  index?: number;
}
```

## Data Flow

### Chat Request Flow

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                                                              │
│  1. User types message                                       │
│  2. useApi().request('/api/v2/agent/process', {...})        │
└──────────────────────────┬───────────────────────────────────┘
                           │ HTTP POST
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                         BACKEND                               │
│                                                               │
│  3. FastAPI routes to agent_v2.process_request()             │
│  4. Orchestrator classifies request                          │
│  5. Appropriate tools executed                               │
│  6. Response compiled                                        │
└──────────────────────────┬───────────────────────────────────┘
                           │ JSON Response
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                                                              │
│  7. Response displayed in chat                               │
│  8. UI updated with any files/actions                        │
└──────────────────────────────────────────────────────────────┘
```

### Streaming Flow (SSE)

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                                                              │
│  const eventSource = new EventSource(...)                   │
│  eventSource.onmessage = (e) => updateUI(e.data)           │
└──────────────────────────┬───────────────────────────────────┘
                           │ SSE Connection
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                         BACKEND                               │
│                                                               │
│  async def event_generator():                                │
│      yield format_sse("status", {...})                       │
│      yield format_sse("tool_call", {...})                    │
│      yield format_sse("complete", {...})                     │
└──────────────────────────────────────────────────────────────┘
```

## Testing Strategy

### Backend Tests

```python
# tests/test_chat.py
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_chat_endpoint():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post(
            "/api/chat/with-file",
            json={"message": "Hello"}
        )
        assert response.status_code == 200
        assert "response" in response.json()
```

### Frontend Tests

```typescript
// src/__tests__/useApi.test.ts
import { renderHook } from '@testing-library/react-hooks';
import { useApi } from '../shared/hooks/useApi';

test('useApi makes authenticated requests', async () => {
  const { result } = renderHook(() => useApi());

  const data = await result.current.request('/api/health');
  expect(data.status).toBe('healthy');
});
```

---

## Related Documentation

- [Architecture Overview](/docs/concepts/architecture) - High-level architecture
- [Agent System](/docs/concepts/agent-system) - Agent design
- [Local Setup](/docs/development/setup) - Development setup
