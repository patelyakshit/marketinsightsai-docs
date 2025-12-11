---
sidebar_position: 4
title: Webhooks
description: Receive real-time notifications for events (Coming Soon)
---

# Webhooks

<span class="status-badge status-badge--beta">Coming Soon</span>

Webhooks allow you to receive real-time HTTP notifications when events occur in MarketInsightsAI.

## Overview

:::info
Webhooks are planned for a future release. This documentation describes the intended functionality.
:::

Instead of polling for updates, configure webhook endpoints to receive push notifications when:

- Reports are generated
- Sessions complete
- Tasks finish
- Errors occur

## Planned Events

| Event | Description |
|-------|-------------|
| `report.generated` | PDF report completed |
| `session.completed` | Chat session finished |
| `task.completed` | Background task finished |
| `task.failed` | Background task failed |
| `document.processed` | KB document indexed |

## Webhook Payload Format

```json
{
  "id": "evt_abc123",
  "type": "report.generated",
  "created": "2024-12-11T10:30:00Z",
  "data": {
    "report_id": "rpt_xyz",
    "report_url": "/reports/tapestry_xyz.pdf",
    "store_name": "Downtown Dallas"
  }
}
```

## Security

Webhooks will include:
- Signature header for verification
- Timestamp for replay protection
- Retry logic for failed deliveries

## Alternative: Server-Sent Events

For real-time updates today, use the SSE streaming endpoint:

```bash
POST /api/v2/agent/process/stream
```

See [Agent V2 API](/docs/api/endpoints/agent-v2#process-request-streaming) for details.

---

## Related Documentation

- [Agent V2 API](/docs/api/endpoints/agent-v2) - Streaming responses
- [API Overview](/docs/api/overview) - API basics
