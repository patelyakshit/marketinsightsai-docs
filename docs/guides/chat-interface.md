---
sidebar_position: 2
title: Chat Interface
description: Learn how to use the AI chat interface effectively
---

# Chat Interface Guide

The AI chat is your primary way to interact with MarketInsightsAI. Learn how to get the most out of it.

## Overview

The chat interface uses GPT-4o to understand your requests and route them to the appropriate tools and agents. It can:

- Answer questions about demographics and consumer segments
- Generate reports and marketing content
- Search your uploaded data and knowledge base
- Perform geographic analysis

## Uploading Files

### Supported File Types

| Type | Extensions | Use Case |
|------|------------|----------|
| **Excel** | `.xlsx`, `.xls` | Store locations, sales data |
| **CSV** | `.csv` | Any tabular data |
| **PDF** | `.pdf` | Documents for knowledge base |
| **Images** | `.png`, `.jpg` | Reference images |

### Upload Process

1. Click the **attachment icon** (📎) in the chat input
2. Select your file
3. Wait for upload confirmation
4. Start asking questions about your data

### File Format Tips

For best results with store data:

```
Required columns:
- Store Name (or Store ID)
- Address (full street address)
- City
- State
- ZIP Code

Optional columns:
- Latitude/Longitude (speeds up geocoding)
- Store Type
- Region
- Any custom attributes
```

## Chat Commands

### Natural Language Queries

Just type naturally! The AI understands context:

| You Say | AI Does |
|---------|---------|
| "Show me the demographics for Store #1" | Fetches Tapestry data |
| "Generate a report for our Dallas location" | Creates PDF report |
| "What marketing works for young professionals?" | Provides targeted advice |
| "Compare Store A and Store B" | Side-by-side analysis |

### Intent Classification

The AI automatically classifies your request:

| Intent | Triggers | Result |
|--------|----------|--------|
| `chat` | General questions | AI response |
| `tapestry` | "report", "demographics", "segments" | PDF generation |
| `marketing` | "marketing", "campaign", "social media" | Content creation |
| `image` | "generate image", "create picture" | Image generation |
| `map` | "where is", "location", "geocode" | Map operations |
| `research` | "research", "find information" | Web + KB search |

## Working with Tapestry Data

### Understanding Segments

When you ask about demographics, the AI returns Tapestry segment information:

```
Dominant Segment: Laptops and Lattes (3B)
LifeMode: Uptown Individuals

Description: Young, educated singles living in
trendy neighborhoods. Tech-savvy early adopters
who frequent coffee shops and value experiences.

Key Traits:
- Age: 25-34
- Income: $75K-$100K
- Education: College+
- Housing: Renters in urban areas
```

### Segment Codes

Tapestry uses a two-character code system:

- **Letter (A-N)**: LifeMode group (14 total)
- **Number (1-8)**: Segment within group

Example: `3B` = LifeMode 3, Segment B

## Generating Content

### Reports

Request a report with natural language:

```
"Generate a Tapestry report for 123 Main St, Dallas, TX"
"Create a demographic report for Store #5"
"I need a PDF report for all my Texas locations"
```

### Marketing Content

Get platform-specific content:

```
"Create an Instagram post for our coffee shop targeting young professionals"
"Generate Facebook ad copy for the Dallas store"
"What marketing message would resonate with suburban families?"
```

### Images

Generate marketing visuals:

```
"Create an image of a modern coffee shop with warm lighting"
"Generate a promotional image for our fitness studio"
```

## Real-Time Transparency

When using Agent V2, you'll see the AI's thinking process:

```
🤔 Understanding your request...
📋 Plan created: 3 steps
   1. Geocode address
   2. Fetch Tapestry data
   3. Generate report

🔧 Running: geocode
   Input: {"address": "123 Main St, Dallas, TX"}
   ✓ Found: (32.7767, -96.7970)

🔧 Running: get_tapestry
   Input: {"lat": 32.7767, "lng": -96.7970}
   ✓ Dominant: Laptops and Lattes (3B)

📄 Generating report...
   ✓ Report created

✅ Complete
```

## Best Practices

### Be Specific

```
❌ "Tell me about my stores"
✅ "What are the demographics for Store #3 in Austin?"
```

### Provide Context

```
❌ "Generate marketing content"
✅ "Generate Instagram content for our organic grocery store
    targeting health-conscious millennials"
```

### Use Follow-ups

The AI remembers context within a session:

```
You: "What segments are at 123 Main St, Dallas?"
AI: "The dominant segment is Laptops and Lattes..."

You: "Generate a report for that location"
AI: "Creating report for 123 Main St, Dallas..."

You: "Now create marketing content for them"
AI: "Based on the Laptops and Lattes segment..."
```

## Troubleshooting

### "I couldn't find that store"

- Check spelling of store name
- Try using the full address instead
- Ensure the file was uploaded successfully

### "No Tapestry data available"

- Address may not have geocoded correctly
- Try a more specific address
- Some locations have limited coverage

### Slow Responses

- Complex requests (multi-store reports) take longer
- Image generation takes 10-30 seconds
- Check the progress indicator for status

## Next Steps

- [Tapestry Reports Guide](/docs/guides/tapestry-reports) - Detailed report customization
- [Marketing Studio](/docs/guides/marketing-studio) - Advanced content creation
- [API Reference](/docs/api/overview) - Programmatic access
