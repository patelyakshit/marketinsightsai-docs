---
sidebar_position: 5
title: Testing
description: Testing strategies and best practices
---

# Testing Guide

Testing strategies for MarketInsightsAI.

## Testing Philosophy

- **Unit tests** for individual functions/components
- **Integration tests** for API endpoints and services
- **E2E tests** for critical user flows
- **Manual testing** for UI/UX validation

## Backend Testing

### Setup

```bash
# Install test dependencies
pip install pytest pytest-asyncio pytest-cov httpx

# Run tests
pytest

# With coverage
pytest --cov=app --cov-report=html
```

### Unit Tests

```python
# tests/unit/test_esri_service.py
import pytest
from app.services.esri_service import parse_segment_code

def test_parse_segment_code():
    result = parse_segment_code("3B")
    assert result["lifemode"] == 3
    assert result["segment"] == "B"

def test_parse_segment_code_invalid():
    with pytest.raises(ValueError):
        parse_segment_code("invalid")
```

### Async Tests

```python
# tests/unit/test_ai_service.py
import pytest
from unittest.mock import AsyncMock, patch

@pytest.mark.asyncio
async def test_get_chat_response():
    with patch('app.services.ai_service.openai_client') as mock_client:
        mock_client.chat.completions.create = AsyncMock(return_value=MockResponse())

        result = await get_chat_response("Hello")
        assert "response" in result
```

### Integration Tests

```python
# tests/integration/test_chat_api.py
import pytest
from httpx import AsyncClient
from app.main import app

@pytest.fixture
async def client():
    async with AsyncClient(app=app, base_url="http://test") as client:
        yield client

@pytest.mark.asyncio
async def test_chat_endpoint(client):
    response = await client.post(
        "/api/chat/with-file",
        json={"message": "Hello", "use_knowledge_base": False}
    )
    assert response.status_code == 200
    data = response.json()
    assert "response" in data

@pytest.mark.asyncio
async def test_chat_requires_message(client):
    response = await client.post(
        "/api/chat/with-file",
        json={}
    )
    assert response.status_code == 422
```

### Tool Tests

```python
# tests/unit/test_tools.py
import pytest
from app.services.tools import get_tool_registry

@pytest.fixture
def registry():
    from app.services.tools import register_all_tools
    register_all_tools()
    return get_tool_registry()

@pytest.mark.asyncio
async def test_geocode_tool(registry):
    result = await registry.execute(
        "geocode",
        {"address": "1600 Pennsylvania Ave, Washington DC"},
        {}
    )
    assert result.success
    assert len(result.result["locations"]) > 0

@pytest.mark.asyncio
async def test_geocode_invalid_address(registry):
    result = await registry.execute(
        "geocode",
        {"address": "xyznotanaddress123"},
        {}
    )
    # Should handle gracefully
    assert result.result["locations"] == []
```

### Database Tests

```python
# tests/integration/test_db.py
import pytest
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from app.db.models import User, ChatSession

@pytest.fixture
async def db_session():
    engine = create_async_engine("sqlite+aiosqlite:///:memory:")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSession(engine) as session:
        yield session

@pytest.mark.asyncio
async def test_create_user(db_session):
    user = User(email="test@example.com", name="Test")
    db_session.add(user)
    await db_session.commit()

    assert user.id is not None
```

## Frontend Testing

### Setup

```bash
# Install dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom

# Configure vitest
# vite.config.ts
export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
});
```

### Component Tests

```typescript
// src/__tests__/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../shared/components/ui/Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalled();
  });

  it('is disabled when loading', () => {
    render(<Button loading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

### Hook Tests

```typescript
// src/__tests__/useApi.test.tsx
import { renderHook, waitFor } from '@testing-library/react';
import { useApi } from '../shared/hooks/useApi';

describe('useApi', () => {
  it('makes authenticated requests', async () => {
    const { result } = renderHook(() => useApi());

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'healthy' }),
    });
    global.fetch = mockFetch;

    const data = await result.current.request('/api/health');
    expect(data.status).toBe('healthy');
  });

  it('handles errors', async () => {
    const { result } = renderHook(() => useApi());

    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ detail: 'Error' }),
    });

    await expect(result.current.request('/api/fail')).rejects.toThrow();
  });
});
```

### Integration Tests

```typescript
// src/__tests__/ChatPage.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AiChatPage } from '../app/routes/AiChat/AiChatPage';

const wrapper = ({ children }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter>{children}</MemoryRouter>
  </QueryClientProvider>
);

describe('AiChatPage', () => {
  it('sends message on submit', async () => {
    render(<AiChatPage />, { wrapper });

    const input = screen.getByPlaceholderText(/type a message/i);
    const button = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Hello' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/thinking/i)).toBeInTheDocument();
    });
  });
});
```

## E2E Testing

### Playwright Setup

```bash
npm install -D @playwright/test
npx playwright install
```

### E2E Tests

```typescript
// e2e/chat.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Chat', () => {
  test.beforeEach(async ({ page }) => {
    // Mock auth
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('token', 'test-token');
    });
  });

  test('sends message and receives response', async ({ page }) => {
    await page.goto('/chat');

    const input = page.getByPlaceholder(/type a message/i);
    await input.fill('What is Tapestry?');
    await input.press('Enter');

    // Wait for response
    await expect(page.getByText(/Tapestry/)).toBeVisible({ timeout: 30000 });
  });

  test('uploads file', async ({ page }) => {
    await page.goto('/chat');

    // Upload file
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles('test-data/stores.xlsx');

    // Verify upload indicator
    await expect(page.getByText(/stores.xlsx/)).toBeVisible();
  });
});
```

## Test Data

### Fixtures

```python
# tests/fixtures/stores.py
SAMPLE_STORES = [
    {
        "name": "Store 1",
        "address": "123 Main St",
        "city": "Dallas",
        "state": "TX",
        "zip": "75201"
    },
    {
        "name": "Store 2",
        "address": "456 Oak Ave",
        "city": "Austin",
        "state": "TX",
        "zip": "78701"
    }
]

SAMPLE_SEGMENTS = [
    {"code": "3B", "name": "Laptops and Lattes", "percent": 35.2},
    {"code": "8A", "name": "City Lights", "percent": 22.8},
]
```

### Mocks

```python
# tests/mocks/openai_mock.py
class MockOpenAIResponse:
    def __init__(self, content: str):
        self.choices = [MockChoice(content)]

class MockChoice:
    def __init__(self, content: str):
        self.message = MockMessage(content)

class MockMessage:
    def __init__(self, content: str):
        self.content = content
```

## Coverage

### Backend Coverage

```bash
# Generate coverage report
pytest --cov=app --cov-report=html --cov-report=term

# View report
open htmlcov/index.html
```

### Frontend Coverage

```bash
# Generate coverage
npm test -- --coverage

# View report
open coverage/lcov-report/index.html
```

### Coverage Goals

| Component | Target |
|-----------|--------|
| Backend Services | 80% |
| Backend API | 70% |
| Frontend Components | 70% |
| Frontend Hooks | 80% |

## CI Integration

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  backend-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with:
          python-version: '3.12'
      - run: pip install -r requirements.txt
      - run: pytest --cov=app

  frontend-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
```

---

## Related Documentation

- [Contributing](/docs/development/contributing) - Development workflow
- [Architecture](/docs/development/architecture) - Code structure
- [Local Setup](/docs/development/setup) - Development environment
