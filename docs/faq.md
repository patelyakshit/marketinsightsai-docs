---
sidebar_position: 102
title: FAQ
description: Frequently asked questions about MarketInsightsAI
---

# Frequently Asked Questions

Common questions about MarketInsightsAI.

## General

### What is MarketInsightsAI?

MarketInsightsAI is an autonomous AI agent platform for location intelligence. It helps businesses understand their customers through demographic analysis, generate targeted marketing content, and make data-driven location decisions.

### Who is it for?

- **Retailers** analyzing store locations
- **Restaurants** understanding customer demographics
- **Real estate** professionals evaluating sites
- **Marketers** creating targeted campaigns
- **Analysts** researching market potential

### Is it free?

MarketInsightsAI is currently in beta and free to use. We plan to introduce paid tiers for advanced features in the future.

---

## Features

### What is Tapestry segmentation?

Tapestry is Esri's consumer segmentation system that classifies U.S. neighborhoods into 67 distinct segments based on demographics, lifestyle, and behavior. It helps you understand who your customers are.

[Learn more about Tapestry →](/docs/concepts/tapestry-segmentation)

### What file formats can I upload?

| Format | Extensions | Use Case |
|--------|------------|----------|
| Excel | `.xlsx`, `.xls` | Store data, sales data |
| CSV | `.csv` | Tabular data |
| PDF | `.pdf` | Knowledge base documents |

### Can I analyze multiple stores at once?

Yes! You can:
- Upload a spreadsheet with multiple stores
- Generate batch reports
- Compare demographics across locations

### How accurate is the demographic data?

Tapestry data is derived from:
- U.S. Census data
- Consumer surveys
- Purchasing data
- Lifestyle indicators

It's updated annually and accurate at the neighborhood level (Census Block Group).

---

## AI & Privacy

### What AI models do you use?

| Service | Provider | Purpose |
|---------|----------|---------|
| Chat & Analysis | OpenAI GPT-4o | Conversation, insights |
| Classification | OpenAI GPT-4o-mini | Request routing |
| Image Generation | Google Gemini Imagen 3 | Marketing visuals |
| Embeddings | OpenAI text-embedding-3 | Knowledge search |

### Is my data secure?

Yes:
- All data is encrypted in transit (HTTPS)
- Database is encrypted at rest
- We don't train AI models on your data
- You can delete your data at any time

### Do you share my data?

No. We don't sell or share your data with third parties. Data is only sent to AI providers (OpenAI, Google) for processing, subject to their privacy policies.

---

## Technical

### What browsers are supported?

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 90+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| IE | Any | ❌ Not supported |

### Is there a mobile app?

Not currently. The web app is responsive and works on mobile browsers, but a native app is not planned.

### Is there an API?

Yes! MarketInsightsAI has a full REST API.

[API Documentation →](/docs/api/overview)

### Can I self-host?

Not currently. MarketInsightsAI is available as a hosted service only. Self-hosting may be available in the future for enterprise customers.

---

## Account

### How do I sign up?

Click "Sign in with Google" on the home page. No separate registration required.

### How do I delete my account?

Contact us to request account deletion. All your data will be permanently removed.

### Can I export my data?

Yes:
- Reports can be downloaded as PDF
- Chat history can be exported (coming soon)
- Knowledge base documents can be re-downloaded

---

## Troubleshooting

### Why is my file not uploading?

Check:
- File is `.xlsx`, `.xls`, or `.csv`
- File is under 10MB
- File isn't corrupted

### Why is geocoding failing?

Tips for better geocoding:
- Include full address with ZIP code
- Use standard abbreviations (St, Ave)
- Avoid PO boxes

### Why is the AI slow?

Response times vary based on:
- Request complexity
- Current API load
- Report generation takes longer

Typical times:
- Simple chat: 2-5 seconds
- Report generation: 10-30 seconds
- Image generation: 15-30 seconds

### Why am I getting rate limited?

Free tier limits:
- 20 requests per minute
- 500 requests per day

Wait a minute and try again, or contact us for higher limits.

---

## Contact

### How do I report a bug?

[Open a GitHub issue](https://github.com/patelyakshit/marketinsightsai-backend/issues) with:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable

### How do I request a feature?

[Open a GitHub issue](https://github.com/patelyakshit/marketinsightsai-backend/issues) with the "enhancement" label.

### How do I get support?

- Check this FAQ
- Read the [documentation](/docs/intro)
- [Open a GitHub issue](https://github.com/patelyakshit/marketinsightsai-backend/issues)

---

## Related Documentation

- [Quick Start](/docs/guides/quick-start) - Get started
- [API Overview](/docs/api/overview) - API access
- [Roadmap](/docs/roadmap) - Future plans
