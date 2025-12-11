---
sidebar_position: 3
title: Reports API
description: Generate PDF reports and batch exports
---

# Reports API

Generate Tapestry demographic reports as PDF files.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/reports/tapestry/generate` | Generate single PDF report |
| `POST` | `/api/reports/batch-export` | Batch export multiple reports |
| `GET` | `/api/reports/{filename}` | Download generated report |

---

## Generate Tapestry Report

Create a PDF report with demographic analysis.

<span class="api-method api-method--post">POST</span> `/api/reports/tapestry/generate`

### Request Body

```json
{
  "store_name": "string (required)",
  "store_address": "string (required)",
  "segments": [
    {
      "code": "string",
      "name": "string",
      "percent": "number"
    }
  ],
  "business_type": "string (optional)",
  "include_insights": true,
  "include_competitor_analysis": false,
  "trade_area_radius": 1
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `store_name` | string | Yes | Display name for the store |
| `store_address` | string | Yes | Full address |
| `segments` | array | No | Pre-fetched segment data |
| `business_type` | string | No | Business category |
| `include_insights` | boolean | No | Add AI insights (default: true) |
| `include_competitor_analysis` | boolean | No | Add competitor context |
| `trade_area_radius` | number | No | Miles for analysis (default: 1) |

### Response

```json
{
  "success": true,
  "report_url": "/reports/tapestry_store1_20241211.pdf",
  "filename": "tapestry_store1_20241211.pdf",
  "store_name": "Downtown Dallas",
  "dominant_segment": {
    "code": "3B",
    "name": "Laptops and Lattes",
    "percent": 35.2
  },
  "generation_time_ms": 3500
}
```

### Example

```bash
curl -X POST /api/reports/tapestry/generate \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "store_name": "Downtown Dallas",
    "store_address": "123 Main St, Dallas, TX 75201",
    "business_type": "coffee_shop",
    "include_insights": true
  }'
```

### With Pre-fetched Segments

```bash
curl -X POST /api/reports/tapestry/generate \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "store_name": "Downtown Dallas",
    "store_address": "123 Main St, Dallas, TX 75201",
    "segments": [
      {"code": "3B", "name": "Laptops and Lattes", "percent": 35.2},
      {"code": "8A", "name": "City Lights", "percent": 22.8},
      {"code": "3C", "name": "Metro Renters", "percent": 15.4}
    ]
  }'
```

---

## Batch Export

Generate multiple reports in a single request.

<span class="api-method api-method--post">POST</span> `/api/reports/batch-export`

### Request Body

```json
{
  "stores": [
    {
      "name": "string",
      "address": "string"
    }
  ],
  "format": "pdf",
  "include_insights": true,
  "business_type": "string (optional)"
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `stores` | array | Yes | List of stores |
| `format` | string | No | Output format (default: "pdf") |
| `include_insights` | boolean | No | Add AI insights |
| `business_type` | string | No | Business type for all |

### Response

```json
{
  "success": true,
  "reports": [
    {
      "store_name": "Store 1",
      "report_url": "/reports/tapestry_store1_20241211.pdf",
      "success": true
    },
    {
      "store_name": "Store 2",
      "report_url": "/reports/tapestry_store2_20241211.pdf",
      "success": true
    }
  ],
  "total": 2,
  "successful": 2,
  "failed": 0,
  "zip_url": "/reports/batch_export_20241211.zip"
}
```

### Example

```bash
curl -X POST /api/reports/batch-export \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "stores": [
      {"name": "Dallas Store", "address": "123 Main St, Dallas, TX"},
      {"name": "Austin Store", "address": "456 Oak Ave, Austin, TX"},
      {"name": "Houston Store", "address": "789 Elm St, Houston, TX"}
    ],
    "business_type": "retail",
    "include_insights": true
  }'
```

---

## Download Report

Download a generated report file.

<span class="api-method api-method--get">GET</span> `/api/reports/{filename}`

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `filename` | string | Report filename |

### Response

Binary PDF file with headers:
```http
Content-Type: application/pdf
Content-Disposition: attachment; filename="report.pdf"
```

### Example

```bash
curl -o report.pdf /api/reports/tapestry_store1_20241211.pdf \
  -H "Authorization: Bearer TOKEN"
```

---

## Business Types

Insights are customized for these business types:

| Type | Description |
|------|-------------|
| `coffee_shop` | Cafés, coffee businesses |
| `restaurant` | Food service |
| `retail` | General retail |
| `fitness` | Gyms, studios |
| `salon` | Beauty services |
| `healthcare` | Medical practices |
| `financial` | Banks, financial services |
| `pet` | Pet stores, services |
| `auto` | Automotive |
| `grocery` | Supermarkets |

---

## Report Contents

Each generated report includes:

### Cover Page
- Store name and address
- Generation date
- MarketInsightsAI branding

### Executive Summary
- Dominant segment overview
- Key demographic highlights
- Trade area description

### Segment Breakdown
- Pie chart of segment distribution
- Top 5 segments with percentages
- Index values vs national average

### Detailed Profiles
For each top segment:
- Demographics (age, income, education)
- Lifestyle characteristics
- Media preferences
- Shopping behavior

### AI-Generated Insights
- Target customer profile
- Product/service recommendations
- Marketing approach suggestions
- Competitive positioning

### Marketing Recommendations
- Platform-specific strategies
- Content themes
- Timing suggestions
- Partnership opportunities

---

## Error Responses

### Invalid Address

```json
{
  "detail": "Could not geocode address: Invalid Street, XX",
  "error_code": "GEOCODE_FAILED",
  "status_code": 400
}
```

### No Segment Data

```json
{
  "detail": "No Tapestry data available for this location",
  "error_code": "NO_DATA",
  "status_code": 404
}
```

### Generation Failed

```json
{
  "detail": "PDF generation failed",
  "error_code": "GENERATION_ERROR",
  "status_code": 500
}
```

---

## Rate Limits

| Operation | Limit |
|-----------|-------|
| Single report | 10/minute |
| Batch export | 2/minute |
| Max stores per batch | 20 |

---

## Related Documentation

- [Tapestry Reports Guide](/docs/guides/tapestry-reports) - User guide
- [Tapestry Segmentation](/docs/concepts/tapestry-segmentation) - Segment reference
- [Agent V2 API](/docs/api/endpoints/agent-v2) - Generate via agent
