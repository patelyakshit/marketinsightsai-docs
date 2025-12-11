---
sidebar_position: 3
title: Tapestry Reports
description: Generate and customize demographic reports with Esri Tapestry segmentation
---

# Tapestry Reports Guide

Learn how to generate beautiful PDF reports with Esri Tapestry demographic segmentation.

## What is Tapestry?

Esri Tapestry Segmentation is a market segmentation system that classifies U.S. neighborhoods into **67 distinct segments** based on demographic and socioeconomic characteristics.

### LifeMode Groups

The 67 segments are organized into 14 LifeMode groups:

| Code | LifeMode | Description |
|------|----------|-------------|
| 1 | Affluent Estates | Wealthy families in exclusive neighborhoods |
| 2 | Upscale Avenues | Prosperous married couples in suburban homes |
| 3 | Uptown Individuals | Young, urban singles with high education |
| 4 | Family Landscapes | Middle-class families in suburban settings |
| 5 | GenXurban | Gen X families in established neighborhoods |
| 6 | Cozy Country Living | Rural families with modest incomes |
| 7 | Ethnic Enclaves | Diverse urban neighborhoods |
| 8 | Middle Ground | Average American households |
| 9 | Senior Styles | Older Americans in various settings |
| 10 | Rustic Outposts | Remote rural communities |
| 11 | Midtown Singles | Young urban renters |
| 12 | Hometown | Small-town America |
| 13 | Next Wave | Young, diverse populations |
| 14 | Scholars and Patriots | College towns and military bases |

## Generating Reports

### From Chat

Simply ask the AI to generate a report:

```
"Generate a Tapestry report for 123 Main St, Dallas, TX"
"Create a demographic report for Store #5"
"I need reports for all my uploaded stores"
```

### From API

```bash
curl -X POST /api/reports/tapestry/generate \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "store_name": "Downtown Dallas",
    "store_address": "123 Main St, Dallas, TX 75201",
    "segments": [
      {
        "code": "3B",
        "name": "Laptops and Lattes",
        "percent": 35.2
      },
      {
        "code": "8A",
        "name": "City Lights",
        "percent": 22.8
      }
    ],
    "include_insights": true,
    "include_competitor_analysis": true
  }'
```

### Batch Export

Generate reports for multiple stores:

```bash
curl -X POST /api/reports/batch-export \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "stores": [
      {"name": "Store 1", "address": "123 Main St, Dallas, TX"},
      {"name": "Store 2", "address": "456 Oak Ave, Austin, TX"}
    ],
    "format": "pdf"
  }'
```

## Report Contents

Each Tapestry report includes:

### 1. Store Information
- Store name and address
- Coordinates (lat/lng)
- Generation date

### 2. Segment Breakdown
- Top segments with percentages
- Pie chart visualization
- Comparison to national averages

### 3. Segment Profiles

For each top segment:
- **Demographics**: Age, income, education
- **Lifestyle**: Interests, activities, values
- **Media Preferences**: How they consume information
- **Shopping Behavior**: Where and how they shop

### 4. AI-Generated Insights

Business-specific recommendations:

```markdown
## Business Insights for Coffee Shop

Based on the dominant "Laptops and Lattes" segment:

**Target Customer Profile:**
Young professionals (25-34) who work remotely and
value quality coffee and workspace amenities.

**Recommended Offerings:**
- Premium single-origin coffee
- Fast, reliable WiFi
- Comfortable seating for laptop work
- Healthy snack options

**Marketing Approach:**
- Instagram-focused social media
- Emphasis on workspace quality
- Sustainability messaging
- Tech-forward imagery
```

### 5. Marketing Recommendations

Platform-specific suggestions:
- Instagram content themes
- Facebook ad targeting
- Email marketing segments
- Local partnership ideas

## Customization Options

### Report Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `store_name` | string | Display name for the store |
| `store_address` | string | Full address |
| `segments` | array | Pre-fetched segment data (optional) |
| `include_insights` | boolean | Add AI-generated insights |
| `include_competitor_analysis` | boolean | Add competitor context |
| `business_type` | string | Business category for tailored insights |
| `trade_area_radius` | number | Miles for analysis area |

### Business Types

Insights are tailored for:

- `coffee_shop` - Café and coffee business
- `restaurant` - Food service
- `retail` - General retail
- `fitness` - Gyms and studios
- `salon` - Beauty services
- `healthcare` - Medical practices
- `financial` - Banks and financial services
- `pet` - Pet stores and services
- `auto` - Automotive services

### Example with Business Type

```bash
curl -X POST /api/reports/tapestry/generate \
  -d '{
    "store_name": "FitLife Gym",
    "store_address": "789 Fitness Blvd, Houston, TX",
    "business_type": "fitness",
    "include_insights": true
  }'
```

## Understanding Results

### Segment Percentages

Percentages represent the proportion of households in the trade area:

```
Laptops and Lattes (3B): 35.2%
City Lights (8A): 22.8%
Metro Renters (3C): 15.4%
Other segments: 26.6%
```

### Index Values

Index shows concentration vs. national average:
- **Index > 100**: Above average presence
- **Index = 100**: National average
- **Index < 100**: Below average presence

```
Laptops and Lattes: Index 285
(2.85x the national average)
```

## Multi-Store Reports

### Portfolio Overview

For multiple stores, get aggregate analysis:

```
"Generate a portfolio report for all my stores"
"Compare demographics across my Texas locations"
```

### Comparison Tables

| Metric | Store 1 | Store 2 | Store 3 |
|--------|---------|---------|---------|
| Top Segment | 3B | 4A | 1A |
| Median Income | $78K | $92K | $145K |
| Median Age | 32 | 38 | 45 |
| College Edu | 68% | 55% | 72% |

## Best Practices

### 1. Use Accurate Addresses

Full, precise addresses yield better results:
```
✅ "123 Main Street, Suite 100, Dallas, TX 75201"
❌ "Main St, Dallas"
```

### 2. Specify Business Type

Context improves insights:
```
✅ "Generate a report for our pet store at..."
❌ "Generate a report for 123 Main St"
```

### 3. Review Multiple Segments

Don't focus only on the dominant segment:
- Secondary segments may represent growth opportunities
- Segment mix matters for marketing strategy

### 4. Update Periodically

Demographics shift over time:
- Regenerate reports annually
- Track changes in segment composition

## Troubleshooting

### "Address not found"

- Check spelling and formatting
- Include ZIP code
- Try nearby intersection

### "No segment data"

- Location may be outside coverage area
- Rural areas have less granular data
- Try a nearby commercial address

### "Report generation failed"

- Check API status
- Verify authentication
- Try with fewer stores in batch

## Next Steps

- [Marketing Studio](/docs/guides/marketing-studio) - Create content from report insights
- [API Reference](/docs/api/endpoints/reports) - Full API documentation
- [Tapestry Segmentation](/docs/concepts/tapestry-segmentation) - Deep dive into segments
