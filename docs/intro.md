---
sidebar_position: 1
slug: /intro
title: Introduction
description: Welcome to MarketInsightsAI - an autonomous AI agent platform for location intelligence
---

# Welcome to MarketInsightsAI

**MarketInsightsAI** is an autonomous AI agent platform designed for location intelligence, consumer demographics, and data-driven marketing. It combines the power of large language models with Esri ArcGIS geographic data to help businesses understand their customers and make better location decisions.

## What is MarketInsightsAI?

MarketInsightsAI is a platform that allows you to:

- **Chat with AI** about your business locations and get intelligent insights
- **Generate Reports** with detailed demographic analysis using Esri Tapestry segmentation
- **Create Marketing Content** tailored to your customer demographics
- **Visualize Data** on interactive maps with ArcGIS integration
- **Search Knowledge** using vector-based semantic search

## Key Features

### 🤖 Multi-Agent Architecture

Built on a Manus-inspired architecture with specialized agents:

| Agent | Role |
|-------|------|
| **Orchestrator** | Routes requests to appropriate specialists |
| **Planner** | Creates execution plans for complex tasks |
| **Executor** | Runs tools and gathers data |
| **Verifier** | Validates results before delivery |

### 📊 Tapestry Reports

Generate beautiful PDF reports with:

- **67 Consumer Segments** from Esri Tapestry
- **14 LifeMode Groups** for high-level categorization
- **AI-Generated Insights** tailored to your business type
- **Marketing Recommendations** based on demographics

### 🎨 Marketing Studio

Create targeted marketing content:

- **Platform-Optimized Copy** for Instagram, Facebook, LinkedIn
- **AI-Generated Images** using Google Gemini Imagen 3
- **Hashtag Suggestions** based on segment preferences
- **Visual Concepts** matched to your audience

### 🗺️ ArcGIS Integration

Deep integration with Esri's platform:

- **Geocoding** - Convert addresses to coordinates
- **GeoEnrichment** - Get demographics for any location
- **Trade Areas** - Generate drive-time polygons
- **Interactive Maps** - Visualize your data

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   AI Chat   │  │  Map View   │  │    Marketing Studio     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST API / SSE
┌────────────────────────────┴────────────────────────────────────┐
│                       Backend (FastAPI)                          │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    Agent System                          │    │
│  │  ┌──────────┐  ┌─────────┐  ┌──────────┐  ┌──────────┐  │    │
│  │  │Orchestr. │→ │ Planner │→ │ Executor │→ │ Verifier │  │    │
│  │  └──────────┘  └─────────┘  └──────────┘  └──────────┘  │    │
│  └─────────────────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    Tool Registry                         │    │
│  │  [Geocode] [Tapestry] [Report] [Image] [Search] [KB]    │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────┬───────────────────────────────────┘
                              │
┌─────────────────────────────┴───────────────────────────────────┐
│                      External Services                           │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────────────┐ │
│  │ OpenAI  │  │ Google  │  │ ArcGIS  │  │ Supabase (Postgres) │ │
│  │  GPT-4o │  │ Gemini  │  │   APIs  │  │      + pgvector     │ │
│  └─────────┘  └─────────┘  └─────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite 7** for fast builds
- **Tailwind CSS 4** for styling
- **TanStack Query** for data fetching
- **ArcGIS Maps SDK** for visualization

### Backend
- **FastAPI** with Python 3.12+
- **SQLAlchemy 2** with async support
- **Supabase** (PostgreSQL + pgvector)
- **OpenAI GPT-4o** for chat and analysis
- **Google Gemini** for image generation

## Live Demo

Try MarketInsightsAI now:

- **App**: [marketinsightsai.vercel.app](https://marketinsightsai.vercel.app)
- **API**: [marketinsightsai-backend-production.up.railway.app](https://marketinsightsai-backend-production.up.railway.app)

## Getting Started

Ready to dive in? Check out our guides:

- [Quick Start Guide](/docs/guides/quick-start) - Get up and running in 5 minutes
- [Chat Interface](/docs/guides/chat-interface) - Learn to use the AI chat
- [Tapestry Reports](/docs/guides/tapestry-reports) - Generate demographic reports
- [API Overview](/docs/api/overview) - Integrate with your applications

## Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/patelyakshit/marketinsightsai-backend/issues)
- **Documentation**: You're already here!

---

*MarketInsightsAI is currently in beta. We'd love your feedback!*
