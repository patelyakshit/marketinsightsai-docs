---
sidebar_position: 4
title: Marketing Studio
description: Create AI-powered marketing content with demographic targeting
---

# Marketing Studio Guide

Create targeted marketing content powered by AI and demographic insights.

## Overview

Marketing Studio combines:
- **Tapestry Demographics** - Know your audience
- **GPT-4o** - Generate compelling copy
- **Gemini Imagen 3** - Create stunning visuals

## Creating Content

### From Chat

Ask the AI naturally:

```
"Create Instagram content for our coffee shop in Dallas"
"Generate Facebook ads targeting young professionals"
"Write email copy for our fitness studio's summer promotion"
```

### With Demographic Context

For best results, provide context:

```
"Based on the Laptops and Lattes segment at Store #1,
create Instagram content for our co-working café"
```

## Content Types

### Social Media Posts

| Platform | Optimized For |
|----------|---------------|
| **Instagram** | Visual storytelling, hashtags, carousel posts |
| **Facebook** | Longer copy, community engagement, event promotion |
| **LinkedIn** | Professional tone, B2B messaging |
| **Twitter/X** | Concise, trending topics, threads |

### Email Marketing

- Subject line variations
- Preview text
- Body copy with CTAs
- Segment-specific personalization

### Ad Copy

- Headline variations
- Body text
- Call-to-action options
- Audience targeting suggestions

## Image Generation

### How It Works

MarketInsightsAI uses Google Gemini Imagen 3 to generate:
- Product photography style images
- Lifestyle imagery
- Promotional graphics
- Social media visuals

### Requesting Images

```
"Generate an image of a modern coffee shop with warm lighting
and young professionals working on laptops"

"Create a promotional image for our fitness studio
showing a diverse group doing yoga"
```

### Image Parameters

| Parameter | Options | Description |
|-----------|---------|-------------|
| `style` | professional, lifestyle, minimal | Visual aesthetic |
| `mood` | warm, energetic, calm, luxurious | Emotional tone |
| `format` | square, landscape, portrait | Aspect ratio |

### Example API Call

```bash
curl -X POST /api/chat/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Modern yoga studio with natural light, minimalist design, peaceful atmosphere",
    "style": "professional",
    "format": "square"
  }'
```

## Demographic Targeting

### Segment-Based Content

Each Tapestry segment has unique preferences:

#### Laptops and Lattes (3B)
```
Messaging: Focus on convenience, quality, experience
Tone: Casual professional, tech-savvy
Visuals: Urban settings, modern aesthetics
Platforms: Instagram, LinkedIn
```

#### Soccer Moms (4A)
```
Messaging: Family-focused, value, convenience
Tone: Friendly, practical, trustworthy
Visuals: Family activities, suburban settings
Platforms: Facebook, Pinterest
```

#### Top Tier (1A)
```
Messaging: Exclusivity, quality, prestige
Tone: Sophisticated, refined
Visuals: Luxury aesthetics, premium materials
Platforms: Instagram, LinkedIn
```

### Content Adaptation

Request content adapted to your audience:

```
"Create marketing content for [business] targeting [segment]"
```

The AI will adjust:
- Language and vocabulary
- Value propositions
- Visual recommendations
- Platform priorities

## Platform-Specific Tips

### Instagram

```json
{
  "content_type": "instagram",
  "elements": {
    "caption": "Compelling story-driven copy",
    "hashtags": ["#relevant", "#trending", "#local"],
    "call_to_action": "Link in bio",
    "carousel_slides": 3-5,
    "optimal_posting": "9am, 12pm, 7pm"
  }
}
```

### Facebook

```json
{
  "content_type": "facebook",
  "elements": {
    "headline": "Attention-grabbing hook",
    "body": "Longer storytelling format",
    "call_to_action": "Direct link to offer",
    "engagement_prompt": "Question or poll",
    "optimal_posting": "1pm, 4pm, 8pm"
  }
}
```

### LinkedIn

```json
{
  "content_type": "linkedin",
  "elements": {
    "hook": "Professional insight or statistic",
    "body": "Value-driven content",
    "call_to_action": "Thought leadership",
    "hashtags": ["#industry", "#professional"],
    "optimal_posting": "7am, 12pm, 5pm"
  }
}
```

## A/B Testing

### Generate Variations

Request multiple versions:

```
"Generate 3 variations of Instagram content for our coffee shop"
```

Response includes:
- **Version A**: Benefit-focused
- **Version B**: Emotion-focused
- **Version C**: Social proof-focused

### Track Performance

Note which approach works best for your segment and iterate.

## Campaigns

### Multi-Platform Campaigns

```
"Create a marketing campaign for our grand opening including
Instagram posts, Facebook ads, and email announcement"
```

### Seasonal Content

```
"Generate summer promotion content for our fitness studio"
"Create holiday marketing for our pet store"
```

## Best Practices

### 1. Start with Demographics

Always base content on segment insights:
```
✅ First: "What segments are at my Dallas location?"
   Then: "Create content for those segments"

❌ "Create generic marketing content"
```

### 2. Be Specific About Business

```
✅ "Create content for our organic pet food store
    targeting health-conscious pet owners"

❌ "Create content for pet store"
```

### 3. Include Brand Guidelines

```
"Create content for [business]. Our tone is friendly and
approachable. Use our tagline 'Fresh, Local, Yours'"
```

### 4. Request Multiple Options

```
"Generate 3 Instagram captions with different approaches:
1. Benefit-focused
2. Story-driven
3. Urgency/FOMO"
```

## API Reference

### Generate Marketing Content

```bash
POST /api/v2/agent/process
{
  "message": "Create Instagram content for coffee shop targeting young professionals",
  "context": {
    "business_type": "coffee_shop",
    "segment": "3B",
    "platform": "instagram"
  }
}
```

### Generate Image

```bash
POST /api/chat/image
{
  "prompt": "Modern coffee shop interior with warm lighting",
  "style": "professional",
  "aspect_ratio": "1:1"
}
```

## Example Outputs

### Instagram Post

```
📍 Your new favorite workspace awaits

Where productivity meets great coffee. Our newest brew is
crafted for those who demand excellence—even in their caffeine.

Premium beans. Fast WiFi. The perfect pour.

Drop in, plug in, power up. ☕💻

#CoffeeAndCode #RemoteWorkLife #DallasCoffee #WorkFromAnywhere
#SpecialtyCoffee #ProductivityHack #CoffeeLover
```

### Facebook Ad

```
Headline: Finally, a Coffee Shop Built for Getting Things Done

Body: We know you need more than just great coffee—you need the
perfect environment to crush your to-do list.

That's why we designed our space with:
✓ Lightning-fast WiFi
✓ Plenty of outlets at every seat
✓ Quiet zones for focused work
✓ The best pour-over in Dallas

Join the professionals who've made us their second office.

CTA: [Visit Us Today]
```

## Next Steps

- [Tapestry Reports](/docs/guides/tapestry-reports) - Get demographic data first
- [API Reference](/docs/api/endpoints/chat) - Full API documentation
- [Agent System](/docs/concepts/agent-system) - Understand the AI
