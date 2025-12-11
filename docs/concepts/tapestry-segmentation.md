---
sidebar_position: 3
title: Tapestry Segmentation
description: Understanding Esri Tapestry consumer segmentation
---

# Tapestry Segmentation

Esri Tapestry Segmentation is the foundation of MarketInsightsAI's demographic analysis.

## What is Tapestry?

Tapestry is a **geodemographic segmentation system** created by Esri that classifies U.S. neighborhoods into 67 distinct segments based on:

- Demographics (age, income, education)
- Socioeconomic factors
- Consumer behavior
- Lifestyle preferences
- Media consumption

## Segment Organization

### Hierarchy

```
LifeMode Summary Groups (14)
    └── LifeMode Groups (14)
        └── Segments (67)
```

### LifeMode Groups

| Code | LifeMode | Segments | Description |
|------|----------|----------|-------------|
| 1 | Affluent Estates | 1A-1E | Wealthy families in exclusive neighborhoods |
| 2 | Upscale Avenues | 2A-2D | Prosperous married couples in suburban homes |
| 3 | Uptown Individuals | 3A-3C | Young, urban singles with high education |
| 4 | Family Landscapes | 4A-4C | Middle-class families in suburban settings |
| 5 | GenXurban | 5A-5E | Gen X families in established neighborhoods |
| 6 | Cozy Country Living | 6A-6F | Rural families with modest incomes |
| 7 | Ethnic Enclaves | 7A-7F | Diverse urban neighborhoods |
| 8 | Middle Ground | 8A-8G | Average American households |
| 9 | Senior Styles | 9A-9F | Older Americans in various settings |
| 10 | Rustic Outposts | 10A-10E | Remote rural communities |
| 11 | Midtown Singles | 11A-11E | Young urban renters |
| 12 | Hometown | 12A-12D | Small-town America |
| 13 | Next Wave | 13A-13E | Young, diverse populations |
| 14 | Scholars and Patriots | 14A-14B | College towns and military bases |

## Popular Segments

### High Income Segments

#### Top Tier (1A)
- **Income**: $200K+
- **Age**: 45-64
- **Housing**: Large single-family homes
- **Education**: Graduate degrees
- **Key Traits**: Exclusive neighborhoods, financial investments, luxury purchases

#### Professional Pride (1B)
- **Income**: $150K-$200K
- **Age**: 35-54
- **Housing**: Suburban homes
- **Education**: College+
- **Key Traits**: Dual-income professionals, family-focused, active lifestyle

### Urban Segments

#### Laptops and Lattes (3B)
- **Income**: $75K-$100K
- **Age**: 25-34
- **Housing**: Urban apartments
- **Education**: College+
- **Key Traits**: Tech-savvy, remote workers, coffee culture, experience-seekers

#### Metro Renters (3C)
- **Income**: $50K-$75K
- **Age**: 25-34
- **Housing**: City apartments
- **Education**: Some college
- **Key Traits**: Public transit users, nightlife, diversity, career-building

#### City Lights (8A)
- **Income**: $40K-$60K
- **Age**: 25-44
- **Housing**: Urban rentals
- **Education**: Varied
- **Key Traits**: Diverse urban neighborhoods, service workers, public transit

### Suburban Segments

#### Soccer Moms (4A)
- **Income**: $100K-$125K
- **Age**: 35-44
- **Housing**: Newer suburban homes
- **Education**: College
- **Key Traits**: Family activities, SUVs, youth sports, busy schedules

#### Home Improvement (4B)
- **Income**: $75K-$100K
- **Age**: 35-54
- **Housing**: Established suburban
- **Education**: Some college
- **Key Traits**: DIY projects, home ownership pride, practical purchases

### Senior Segments

#### Silver and Gold (9A)
- **Income**: $75K+
- **Age**: 65+
- **Housing**: Single-family or retirement communities
- **Education**: College
- **Key Traits**: Active retirees, travel, grandchildren, health-conscious

#### Golden Years (9B)
- **Income**: $50K-$75K
- **Age**: 65+
- **Housing**: Single-family homes
- **Education**: High school+
- **Key Traits**: Comfortable retirement, gardening, traditional media

## Segment Data Points

Each segment includes:

### Demographics
- Age distribution
- Household composition
- Marital status
- Education levels
- Employment status

### Financials
- Median household income
- Net worth range
- Home ownership rate
- Median home value

### Lifestyle
- Primary interests
- Recreation activities
- Shopping preferences
- Brand affinities

### Media
- TV viewing habits
- Social media usage
- Radio preferences
- Magazine readership

## Using Segments in MarketInsightsAI

### Getting Segment Data

```bash
# Via API
curl -X POST /api/v2/agent/process \
  -d '{"message": "What segments are at 123 Main St, Dallas, TX?"}'

# Response includes:
{
  "dominant_segment": {
    "code": "3B",
    "name": "Laptops and Lattes",
    "percent": 35.2,
    "index": 285
  },
  "segments": [
    {"code": "3B", "name": "Laptops and Lattes", "percent": 35.2},
    {"code": "8A", "name": "City Lights", "percent": 22.8},
    {"code": "3C", "name": "Metro Renters", "percent": 15.4}
  ]
}
```

### Understanding Index Values

The **index** shows concentration relative to national average:

| Index | Meaning | Interpretation |
|-------|---------|----------------|
| 100 | National average | Same as typical U.S. |
| 150 | 1.5x average | Above average presence |
| 200 | 2x average | Strong presence |
| 300+ | 3x+ average | Dominant presence |
| 50 | 0.5x average | Below average |

**Example**: Index 285 means this segment is 2.85x more concentrated here than nationally.

### Targeting by Segment

Each segment has specific preferences:

#### Laptops and Lattes (3B)
```
Marketing Approach:
- Platforms: Instagram, LinkedIn
- Messaging: Experience, quality, convenience
- Visuals: Modern, urban, tech-forward
- Timing: Early morning, lunch, evening commute

Effective Content:
- Remote work benefits
- Premium quality emphasis
- Sustainability messaging
- Local/artisanal focus
```

#### Soccer Moms (4A)
```
Marketing Approach:
- Platforms: Facebook, Pinterest
- Messaging: Family, value, convenience
- Visuals: Family activities, home life
- Timing: School hours, evenings, weekends

Effective Content:
- Family-friendly messaging
- Time-saving solutions
- Health and safety focus
- Community involvement
```

## Segment Comparison

### Trade Area Analysis

Compare segments across locations:

```
Location A (Urban):
├── Laptops and Lattes: 35%
├── City Lights: 25%
└── Metro Renters: 20%

Location B (Suburban):
├── Soccer Moms: 30%
├── Home Improvement: 25%
└── GenXurban: 20%

Insight: Location A targets young professionals,
Location B targets families. Different marketing needed.
```

### Opportunity Identification

Use segment data to find opportunities:

```
Current Customer Profile:
- Laptops and Lattes: 35%
- City Lights: 25%

Underserved Segment:
- Metro Renters: 15% (potential growth)

Action: Create marketing targeting Metro Renters
to expand customer base.
```

## Best Practices

### 1. Look Beyond Dominant Segment

Secondary segments may represent:
- Growth opportunities
- Underserved markets
- Seasonal customers

### 2. Consider Segment Mix

A 50/50 split requires different strategy than 80/20.

### 3. Update Regularly

Demographics shift. Regenerate reports annually.

### 4. Combine with Other Data

Tapestry is most powerful when combined with:
- Sales data
- Customer surveys
- Competitive analysis

## Limitations

### Coverage
- U.S. only
- Less accurate in rural areas
- Based on Census Block Groups

### Currency
- Data updated annually
- May lag demographic shifts
- New developments underrepresented

### Generalization
- Segments are averages
- Individual variation exists
- Use as guidance, not absolute truth

## Related Documentation

- [Tapestry Reports Guide](/docs/guides/tapestry-reports) - Generate reports
- [Marketing Studio](/docs/guides/marketing-studio) - Segment-targeted content
- [API Reference](/docs/api/endpoints/reports) - Report API
