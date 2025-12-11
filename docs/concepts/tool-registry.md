---
sidebar_position: 4
title: Tool Registry
description: Available tools in the MarketInsightsAI agent system
---

# Tool Registry

The Tool Registry provides a centralized collection of tools that agents can use to perform actions.

## Overview

Tools are self-contained functions that:
- Accept structured input parameters
- Perform a specific action
- Return structured output
- Log execution for transparency

```python
# Example tool execution
result = await registry.execute(
    "geocode",
    {"address": "123 Main St, Dallas, TX"},
    context={"user_id": "abc123"}
)
# result.success = True
# result.result = {"lat": 32.7767, "lng": -96.7970}
```

## Tool Categories

### GIS Tools

Geographic and location-based operations.

#### `geocode`
Convert address to coordinates.

```json
{
  "name": "geocode",
  "category": "gis",
  "input": {
    "address": "string (required)",
    "max_results": "number (default: 1)"
  },
  "output": {
    "locations": [{
      "address": "string",
      "latitude": "number",
      "longitude": "number",
      "score": "number"
    }]
  }
}
```

**Example**:
```bash
POST /api/v2/agent/tools/geocode/execute
{
  "address": "123 Main St, Dallas, TX",
  "max_results": 3
}
```

#### `reverse_geocode`
Convert coordinates to address.

```json
{
  "name": "reverse_geocode",
  "category": "gis",
  "input": {
    "latitude": "number (required)",
    "longitude": "number (required)"
  },
  "output": {
    "address": "string",
    "city": "string",
    "state": "string",
    "zip": "string"
  }
}
```

#### `get_tapestry`
Fetch Tapestry segment data for a location.

```json
{
  "name": "get_tapestry",
  "category": "gis",
  "input": {
    "address": "string (required)",
    "radius_miles": "number (default: 1)"
  },
  "output": {
    "dominant_segment": {
      "code": "string",
      "name": "string",
      "percent": "number",
      "index": "number"
    },
    "segments": [{
      "code": "string",
      "name": "string",
      "percent": "number"
    }],
    "location": {
      "latitude": "number",
      "longitude": "number"
    }
  }
}
```

#### `get_drive_time_area`
Generate drive-time polygon.

```json
{
  "name": "get_drive_time_area",
  "category": "gis",
  "input": {
    "latitude": "number (required)",
    "longitude": "number (required)",
    "minutes": "number (default: 10)",
    "mode": "string (driving|walking)"
  },
  "output": {
    "polygon": "GeoJSON",
    "area_sq_miles": "number"
  }
}
```

#### `find_nearby_places`
Search for points of interest.

```json
{
  "name": "find_nearby_places",
  "category": "gis",
  "input": {
    "latitude": "number (required)",
    "longitude": "number (required)",
    "category": "string",
    "radius_meters": "number (default: 1000)",
    "limit": "number (default: 10)"
  },
  "output": {
    "places": [{
      "name": "string",
      "category": "string",
      "distance_meters": "number",
      "address": "string"
    }]
  }
}
```

---

### Data Tools

Data retrieval and processing operations.

#### `web_search`
Search the internet.

```json
{
  "name": "web_search",
  "category": "data",
  "input": {
    "query": "string (required)",
    "num_results": "number (default: 5)"
  },
  "output": {
    "results": [{
      "title": "string",
      "url": "string",
      "snippet": "string"
    }]
  }
}
```

#### `fetch_url`
Retrieve webpage content.

```json
{
  "name": "fetch_url",
  "category": "data",
  "input": {
    "url": "string (required)",
    "extract_text": "boolean (default: true)"
  },
  "output": {
    "content": "string",
    "title": "string",
    "status_code": "number"
  }
}
```

#### `kb_search`
Search knowledge base documents.

```json
{
  "name": "kb_search",
  "category": "data",
  "input": {
    "query": "string (required)",
    "limit": "number (default: 5)",
    "threshold": "number (default: 0.7)"
  },
  "output": {
    "results": [{
      "title": "string",
      "content": "string",
      "score": "number",
      "metadata": "object"
    }]
  }
}
```

#### `parse_excel`
Extract data from Excel files.

```json
{
  "name": "parse_excel",
  "category": "data",
  "input": {
    "file_content": "string (base64)",
    "sheet_name": "string (optional)"
  },
  "output": {
    "headers": ["string"],
    "rows": [["any"]],
    "row_count": "number"
  }
}
```

#### `parse_csv`
Parse CSV data.

```json
{
  "name": "parse_csv",
  "category": "data",
  "input": {
    "content": "string (required)",
    "delimiter": "string (default: ',')"
  },
  "output": {
    "headers": ["string"],
    "rows": [["string"]],
    "row_count": "number"
  }
}
```

---

### Generate Tools

Content and file generation operations.

#### `generate_report`
Create PDF Tapestry report.

```json
{
  "name": "generate_report",
  "category": "generate",
  "input": {
    "store_name": "string (required)",
    "store_address": "string (required)",
    "segments": "array (required)",
    "business_type": "string (optional)",
    "include_insights": "boolean (default: true)"
  },
  "output": {
    "report_url": "string",
    "filename": "string",
    "pages": "number"
  }
}
```

#### `generate_image`
Create AI-generated image.

```json
{
  "name": "generate_image",
  "category": "generate",
  "input": {
    "prompt": "string (required)",
    "style": "string (professional|lifestyle|minimal)",
    "aspect_ratio": "string (1:1|16:9|9:16)"
  },
  "output": {
    "image_url": "string",
    "description": "string"
  }
}
```

#### `generate_marketing`
Create marketing content.

```json
{
  "name": "generate_marketing",
  "category": "generate",
  "input": {
    "store_name": "string (required)",
    "platform": "string (instagram|facebook|linkedin)",
    "segment": "string (optional)",
    "tone": "string (professional|casual|energetic)",
    "topic": "string (optional)"
  },
  "output": {
    "headline": "string",
    "body": "string",
    "hashtags": ["string"],
    "visual_concept": "string"
  }
}
```

#### `generate_presentation`
Create PowerPoint slides (coming soon).

```json
{
  "name": "generate_presentation",
  "category": "generate",
  "input": {
    "title": "string (required)",
    "content": "object (required)",
    "template": "string (default|minimal|corporate)",
    "slides": "number (default: 5)"
  },
  "output": {
    "file_url": "string",
    "filename": "string",
    "slide_count": "number"
  }
}
```

---

### System Tools

File and workspace operations.

#### `create_file`
Save file to workspace.

```json
{
  "name": "create_file",
  "category": "system",
  "input": {
    "filename": "string (required)",
    "content": "string (required)",
    "content_type": "string (text|binary)"
  },
  "output": {
    "file_url": "string",
    "size_bytes": "number"
  }
}
```

#### `read_file`
Read file from workspace.

```json
{
  "name": "read_file",
  "category": "system",
  "input": {
    "filename": "string (required)"
  },
  "output": {
    "content": "string",
    "content_type": "string",
    "size_bytes": "number"
  }
}
```

---

## Using Tools via API

### List All Tools

```bash
GET /api/v2/agent/tools
```

Response:
```json
{
  "tools": [
    {
      "name": "geocode",
      "category": "gis",
      "description": "Convert address to coordinates",
      "parameters": {...}
    },
    ...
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

### Get Tool Info

```bash
GET /api/v2/agent/tools/geocode
```

### Execute Tool Directly

```bash
POST /api/v2/agent/tools/geocode/execute
{
  "address": "123 Main St, Dallas, TX"
}
```

Response:
```json
{
  "success": true,
  "tool": "geocode",
  "result": {
    "locations": [{
      "address": "123 Main St, Dallas, TX 75201",
      "latitude": 32.7767,
      "longitude": -96.7970,
      "score": 100
    }]
  },
  "duration_ms": 245
}
```

## Adding Custom Tools

### Tool Definition

```python
from app.services.tools import ToolDefinition, ToolCategory, register_tool

@register_tool
def my_custom_tool():
    return ToolDefinition(
        name="my_tool",
        category=ToolCategory.DATA,
        description="Does something useful",
        parameters={
            "input_param": {
                "type": "string",
                "description": "Input value",
                "required": True
            }
        },
        handler=my_tool_handler
    )

async def my_tool_handler(params: dict, context: dict) -> dict:
    input_value = params["input_param"]
    # Do something
    return {"result": "processed"}
```

### Registering Tools

```python
# In app/services/tools/__init__.py
from .my_tools import register_my_tools

def register_all_tools():
    register_gis_tools()
    register_data_tools()
    register_generate_tools()
    register_system_tools()
    register_my_tools()  # Add your tools
```

## Tool Execution Logging

All tool executions are logged:

```json
{
  "tool": "geocode",
  "input": {"address": "123 Main St"},
  "output": {"lat": 32.77, "lng": -96.79},
  "success": true,
  "duration_ms": 245,
  "timestamp": "2024-12-11T10:30:00Z",
  "user_id": "abc123",
  "session_id": "xyz789"
}
```

## Related Documentation

- [Agent System](/docs/concepts/agent-system) - How agents use tools
- [Agent V2 API](/docs/api/endpoints/agent-v2) - API reference
- [Architecture](/docs/concepts/architecture) - System overview
