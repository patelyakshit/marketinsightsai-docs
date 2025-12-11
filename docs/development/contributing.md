---
sidebar_position: 3
title: Contributing
description: Guidelines for contributing to MarketInsightsAI
---

# Contributing Guide

Thank you for your interest in contributing to MarketInsightsAI!

## Getting Started

1. Fork the repository
2. Clone your fork
3. Set up local development (see [Local Setup](/docs/development/setup))
4. Create a feature branch
5. Make your changes
6. Submit a pull request

## Code Style

### Python (Backend)

We follow PEP 8 with some modifications:

```python
# Good
async def get_tapestry_data(address: str, radius: float = 1.0) -> TapestryResult:
    """
    Fetch Tapestry segmentation data for an address.

    Args:
        address: Full street address
        radius: Search radius in miles

    Returns:
        TapestryResult with segments
    """
    pass

# Bad
def getTapestryData(address, radius):
    pass
```

**Guidelines**:
- Type hints required for all functions
- Docstrings for public functions
- Max line length: 100 characters
- Use `async/await` for I/O operations

### TypeScript (Frontend)

```typescript
// Good
interface ChatMessageProps {
  message: ChatMessage;
  isUser: boolean;
  onRetry?: () => void;
}

function ChatMessageBubble({ message, isUser, onRetry }: ChatMessageProps) {
  return (
    <div className={cn('rounded-lg p-4', isUser ? 'bg-blue-500' : 'bg-gray-100')}>
      {message.content}
    </div>
  );
}

// Bad
function ChatMessageBubble(props: any) {
  return <div>{props.message.content}</div>;
}
```

**Guidelines**:
- Strict TypeScript (minimal `any`)
- Interface over type for object shapes
- Functional components with hooks
- Use `cn()` or `clsx()` for conditional classes

## Git Workflow

### Branch Naming

```
feature/add-competitor-analysis
fix/geocode-error-handling
docs/update-api-reference
refactor/simplify-tool-registry
```

### Commit Messages

Follow conventional commits:

```
feat: add competitor analysis tool
fix: handle geocode failures gracefully
docs: update API authentication guide
refactor: simplify tool registry pattern
test: add integration tests for reports
chore: update dependencies
```

### Pull Request Process

1. **Create PR against `dev` branch**
2. **Fill out PR template**:
   ```markdown
   ## Summary
   Brief description of changes

   ## Changes
   - Added X
   - Fixed Y
   - Updated Z

   ## Testing
   - [ ] Unit tests pass
   - [ ] Manual testing done
   - [ ] No regressions

   ## Screenshots (if UI changes)
   ```
3. **Request review**
4. **Address feedback**
5. **Merge when approved**

## Development Workflow

### Backend Changes

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
# ...

# Run tests
pytest

# Run linter
ruff check app/

# Commit
git add .
git commit -m "feat: description"

# Push
git push origin feature/my-feature
```

### Frontend Changes

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
# ...

# Run type check
npm run type-check

# Run linter
npm run lint

# Run tests
npm test

# Commit
git add .
git commit -m "feat: description"

# Push
git push origin feature/my-feature
```

## Testing

### Backend Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app

# Run specific test
pytest tests/test_chat.py::test_chat_endpoint
```

### Frontend Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test
npm test -- ChatMessage
```

## Adding New Features

### Adding a New Tool

1. Create tool file:

```python
# app/services/tools/my_tools.py
from app.services.tools import register_tool, ToolDefinition, ToolCategory

@register_tool
def my_new_tool():
    return ToolDefinition(
        name="my_tool",
        category=ToolCategory.DATA,
        description="Does something useful",
        parameters={
            "param1": {
                "type": "string",
                "description": "Description",
                "required": True
            }
        },
        handler=my_tool_handler
    )

async def my_tool_handler(params: dict, context: dict) -> dict:
    # Implementation
    return {"result": "value"}
```

2. Register in `__init__.py`:

```python
# app/services/tools/__init__.py
from .my_tools import register_my_tools

def register_all_tools():
    # ...existing tools...
    register_my_tools()
```

3. Add tests:

```python
# tests/test_tools.py
@pytest.mark.asyncio
async def test_my_tool():
    result = await registry.execute("my_tool", {"param1": "value"}, {})
    assert result.success
```

### Adding a New Endpoint

1. Create router file:

```python
# app/api/my_feature.py
from fastapi import APIRouter, Depends
from app.api.deps import get_db, get_current_user

router = APIRouter()

@router.get("/")
async def list_items(db = Depends(get_db)):
    pass

@router.post("/")
async def create_item(request: CreateRequest, db = Depends(get_db)):
    pass
```

2. Register in `main.py`:

```python
from app.api import my_feature

app.include_router(my_feature.router, prefix="/api/my-feature", tags=["My Feature"])
```

3. Update documentation

### Adding a Frontend Component

1. Create component:

```typescript
// src/shared/components/MyComponent.tsx
interface MyComponentProps {
  value: string;
  onChange: (value: string) => void;
}

export function MyComponent({ value, onChange }: MyComponentProps) {
  return (
    <div className="...">
      {/* Implementation */}
    </div>
  );
}
```

2. Export from index:

```typescript
// src/shared/components/index.ts
export { MyComponent } from './MyComponent';
```

3. Add Storybook story (if applicable)

## Documentation

When adding features, update:

1. **API docs** (`docs/api/`) - New endpoints
2. **Concept docs** (`docs/concepts/`) - Architecture changes
3. **Guide docs** (`docs/guides/`) - User-facing features
4. **Type definitions** - TypeScript types
5. **README** - Major changes

## Code Review Checklist

### For Reviewers

- [ ] Code follows style guidelines
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance impact considered
- [ ] Backward compatibility maintained

### For Authors

- [ ] Self-reviewed changes
- [ ] Tests pass locally
- [ ] Lint passes
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] PR description is complete

## Questions?

- Open an issue for discussion
- Tag maintainers for guidance

---

## Related Documentation

- [Local Setup](/docs/development/setup) - Development environment
- [Architecture](/docs/development/architecture) - Code structure
- [Deployment](/docs/development/deployment) - Deploy changes
