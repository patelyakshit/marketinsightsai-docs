---
sidebar_position: 3
title: Tools Reference
description: Complete reference for all available agent tools
---

# Tools Reference

Quick reference for all tools available in the MarketInsightsAI agent system.

For detailed documentation, see [Tool Registry](/docs/concepts/tool-registry).

## GIS Tools

### geocode

Convert address to coordinates.

```json
{
  "input": {
    "address": "123 Main St, Dallas, TX"
  },
  "output": {
    "locations": [{"lat": 32.77, "lng": -96.79, "score": 100}]
  }
}
```

### reverse_geocode

Convert coordinates to address.

```json
{
  "input": {
    "latitude": 32.77,
    "longitude": -96.79
  },
  "output": {
    "address": "123 Main St, Dallas, TX 75201"
  }
}
```

### get_tapestry

Get Tapestry segment data for a location.

```json
{
  "input": {
    "address": "123 Main St, Dallas, TX",
    "radius_miles": 1
  },
  "output": {
    "dominant_segment": {"code": "3B", "name": "Laptops and Lattes", "percent": 35.2},
    "segments": [...]
  }
}
```

### get_drive_time_area

Generate drive-time polygon.

```json
{
  "input": {
    "latitude": 32.77,
    "longitude": -96.79,
    "minutes": 10,
    "mode": "driving"
  },
  "output": {
    "polygon": "GeoJSON",
    "area_sq_miles": 15.2
  }
}
```

### find_nearby_places

Search for nearby points of interest.

```json
{
  "input": {
    "latitude": 32.77,
    "longitude": -96.79,
    "category": "coffee shop",
    "radius_meters": 1000
  },
  "output": {
    "places": [{"name": "...", "distance_meters": 150}]
  }
}
```

---

## Data Tools

### web_search

Search the internet.

```json
{
  "input": {
    "query": "coffee shop marketing trends 2024",
    "num_results": 5
  },
  "output": {
    "results": [{"title": "...", "url": "...", "snippet": "..."}]
  }
}
```

### fetch_url

Retrieve webpage content.

```json
{
  "input": {
    "url": "https://example.com/article",
    "extract_text": true
  },
  "output": {
    "content": "Article text...",
    "title": "Page Title"
  }
}
```

### kb_search

Search knowledge base documents.

```json
{
  "input": {
    "query": "marketing strategies",
    "limit": 5
  },
  "output": {
    "results": [{"title": "...", "content": "...", "score": 0.92}]
  }
}
```

### parse_excel

Extract data from Excel file.

```json
{
  "input": {
    "file_content": "base64...",
    "sheet_name": "Sheet1"
  },
  "output": {
    "headers": ["Name", "Address"],
    "rows": [["Store 1", "123 Main St"]],
    "row_count": 1
  }
}
```

---

## Generate Tools

### generate_report

Create PDF Tapestry report.

```json
{
  "input": {
    "store_name": "Downtown Dallas",
    "store_address": "123 Main St, Dallas, TX",
    "segments": [...],
    "business_type": "coffee_shop"
  },
  "output": {
    "report_url": "/reports/tapestry_abc.pdf",
    "filename": "tapestry_abc.pdf"
  }
}
```

### generate_image

Create AI-generated image.

```json
{
  "input": {
    "prompt": "Modern coffee shop with warm lighting",
    "style": "professional"
  },
  "output": {
    "image_url": "/reports/marketing_xyz.png"
  }
}
```

### generate_marketing

Create marketing content.

```json
{
  "input": {
    "store_name": "Downtown Dallas",
    "platform": "instagram",
    "segment": "3B"
  },
  "output": {
    "headline": "...",
    "body": "...",
    "hashtags": ["#coffee", "#dallas"]
  }
}
```

---

## System Tools

### create_file

Save file to workspace.

```json
{
  "input": {
    "filename": "analysis.txt",
    "content": "File content..."
  },
  "output": {
    "file_url": "/workspace/analysis.txt"
  }
}
```

### read_file

Read file from workspace.

```json
{
  "input": {
    "filename": "analysis.txt"
  },
  "output": {
    "content": "File content...",
    "size_bytes": 1024
  }
}
```

---

## Tool Categories

| Category | Tools | Description |
|----------|-------|-------------|
| `gis` | 5 | Geographic operations |
| `data` | 5 | Data retrieval/processing |
| `generate` | 4 | Content generation |
| `system` | 2 | File operations |

---

## Executing Tools

### Via Agent

```bash
POST /api/v2/agent/process
{
  "message": "Geocode 123 Main St, Dallas, TX"
}
```

The agent automatically selects and executes the appropriate tool.

### Directly

```bash
POST /api/v2/agent/tools/geocode/execute
{
  "address": "123 Main St, Dallas, TX"
}
```

---

## Related Documentation

- [Tool Registry](/docs/concepts/tool-registry) - Detailed tool documentation
- [Agent System](/docs/concepts/agent-system) - How agents use tools
- [Agent V2 API](/docs/api/endpoints/agent-v2) - API reference
