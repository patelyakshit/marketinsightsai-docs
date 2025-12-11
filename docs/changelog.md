---
sidebar_position: 100
title: Changelog
description: Release notes and version history
---

# Changelog

All notable changes to MarketInsightsAI.

## [Unreleased]

### Added
- Agent V2 API with unified processing endpoint
- Tool Registry system for extensible tool management
- SSE streaming for real-time agent transparency
- Request classification (chat, tapestry, marketing, image, map, research)
- Frontend agent transparency UI components

### In Progress
- Agent UI integration with main chat
- Session state persistence
- Tool execution logging

---

## [0.2.0] - 2024-12-11

### Added
- **Agent V2 System**
  - New `/api/v2/agent/process` unified endpoint
  - Streaming support via `/api/v2/agent/process/stream`
  - Tool listing via `/api/v2/agent/tools`
  - Direct tool execution for testing

- **Tool Registry**
  - GIS Tools: geocode, reverse_geocode, get_tapestry, get_drive_time_area, find_nearby_places
  - Data Tools: web_search, fetch_url, kb_search, parse_excel
  - Generate Tools: generate_report, generate_image, generate_marketing
  - System Tools: create_file, read_file

- **Frontend Agent Components**
  - AgentEventStream hook for SSE consumption
  - AgentProgressBar component
  - AgentThinkingBubble component
  - ToolCallCard component
  - Comprehensive TypeScript types for agent system

### Changed
- Tools registered at application startup
- Improved request classification accuracy

---

## [0.1.5] - 2024-12-10

### Added
- Batch export endpoint for multiple PDF reports
- Business type detection for tailored AI insights
- Dog-specific business type detection
- Customer-centric language in reports

### Fixed
- Image generation logging improvements
- PDF download reliability

---

## [0.1.4] - 2024-12-09

### Added
- Supabase integration (PostgreSQL + pgvector)
- Sentry error monitoring for backend
- GitHub and Sentry MCP servers for Claude Code

### Changed
- Migrated from SQLite to PostgreSQL
- Improved error tracking and reporting

---

## [0.1.3] - 2024-12-08

### Added
- Multi-store report generation
- Store comparison feature
- Improved map integration

### Fixed
- ArcGIS geocoding reliability
- Chat streaming issues

---

## [0.1.2] - 2024-12-05

### Added
- Marketing Studio with AI-generated content
- Google Gemini Imagen 3 integration
- Platform-specific content optimization

### Changed
- Improved chat interface responsiveness
- Enhanced file upload handling

---

## [0.1.1] - 2024-12-01

### Added
- Knowledge Base with vector search (pgvector)
- Document upload and indexing
- Semantic search in chat

### Fixed
- Authentication token refresh
- Session persistence

---

## [0.1.0] - 2024-11-25

### Added
- Initial release
- AI Chat with GPT-4o
- Tapestry PDF report generation
- Google OAuth authentication
- ArcGIS map integration
- File upload (Excel/CSV)
- Basic knowledge base

---

## Version Format

We use [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking API changes
- **MINOR**: New features, backwards compatible
- **PATCH**: Bug fixes, backwards compatible

---

## Upgrade Notes

### 0.1.x → 0.2.x

No breaking changes. New Agent V2 endpoints are additive.

```python
# Old way (still works)
POST /api/chat/with-file
{"message": "..."}

# New way (recommended)
POST /api/v2/agent/process
{"message": "..."}
```

---

## Links

- [Roadmap](/docs/roadmap) - Planned features
- [GitHub Releases](https://github.com/patelyakshit/marketinsightsai-backend/releases)
