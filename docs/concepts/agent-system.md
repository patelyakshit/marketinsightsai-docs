---
sidebar_position: 2
title: Agent System
description: Understanding MarketInsightsAI's multi-agent architecture
---

# Agent System

MarketInsightsAI uses a multi-agent architecture inspired by [Manus AI](https://manus.im) to handle complex tasks autonomously.

## Overview

Instead of a single monolithic AI, we use specialized agents that work together:

```
┌─────────────────────────────────────────────────────────────┐
│                     ORCHESTRATOR                             │
│  Receives request, classifies intent, delegates to agents   │
└──────────────────────────┬──────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │   PLANNER   │ │  EXECUTOR   │ │  VERIFIER   │
    │ Creates     │ │ Runs tools  │ │ Validates   │
    │ step-by-   │ │ and gathers │ │ results     │
    │ step plans │ │ data        │ │             │
    └─────────────┘ └─────────────┘ └─────────────┘
```

## Why Multi-Agent?

| Single Agent | Multi-Agent |
|--------------|-------------|
| One prompt does everything | Specialized prompts per role |
| Context gets cluttered | Each agent has focused context |
| Hard to debug | Clear responsibility boundaries |
| Difficult to scale | Add new specialists easily |

## Agent Types

### Orchestrator

**Role**: Request routing and coordination

```python
class OrchestratorAgent:
    """
    The entry point for all requests.
    Classifies intent and routes to specialists.
    """

    def classify(self, message: str) -> TaskType:
        # Uses LLM to classify:
        # - chat: General conversation
        # - tapestry: Demographics/reports
        # - marketing: Content generation
        # - image: Image generation
        # - map: Location queries
        # - research: Information gathering
        pass

    def route(self, task_type: TaskType, context: dict):
        # Routes to appropriate agent or tool chain
        pass
```

**Responsibilities**:
- Parse user intent
- Classify request type
- Select appropriate workflow
- Coordinate agent responses

### Planner

**Role**: Break complex tasks into steps

```python
class PlannerAgent:
    """
    Creates execution plans for complex tasks.
    """

    def create_plan(self, task: str, available_tools: list) -> Plan:
        # Returns structured plan:
        # {
        #   "goal": "Generate Tapestry report",
        #   "steps": [
        #     {"action": "geocode", "input": "address"},
        #     {"action": "get_tapestry", "input": "coordinates"},
        #     {"action": "generate_report", "input": "segments"}
        #   ]
        # }
        pass
```

**Responsibilities**:
- Analyze task requirements
- Identify required tools
- Order steps logically
- Estimate resource needs

### Executor

**Role**: Run tools and gather data

```python
class ExecutorAgent:
    """
    Executes planned steps using tools.
    """

    def execute_step(self, step: PlanStep, context: dict) -> StepResult:
        # Runs the tool and captures result
        tool = self.registry.get(step.tool_name)
        result = await tool.execute(step.input)
        return StepResult(success=result.success, data=result.data)

    def execute_plan(self, plan: Plan) -> ExecutionResult:
        # Executes all steps, handling failures
        pass
```

**Responsibilities**:
- Call tools with correct parameters
- Handle errors and retries
- Collect intermediate results
- Report progress via events

### Verifier

**Role**: Validate results before delivery

```python
class VerifierAgent:
    """
    Validates outputs meet quality standards.
    """

    def verify(self, result: ExecutionResult, original_task: str) -> VerifyResult:
        # Checks:
        # - Does result answer the question?
        # - Is data complete and accurate?
        # - Are there any errors or warnings?
        pass
```

**Responsibilities**:
- Check result completeness
- Validate data accuracy
- Detect hallucinations
- Suggest corrections

## Request Flow

### Simple Request (Chat)

```
User: "What is Tapestry segmentation?"
         │
         ▼
    Orchestrator
    └── classify → "chat"
    └── route → Direct AI response
         │
         ▼
    Response: "Tapestry segmentation is..."
```

### Complex Request (Report)

```
User: "Generate a report for 123 Main St, Dallas"
         │
         ▼
    Orchestrator
    └── classify → "tapestry"
    └── route → Planner
         │
         ▼
    Planner
    └── create_plan:
        1. geocode("123 Main St, Dallas")
        2. get_tapestry(lat, lng)
        3. generate_insights(segments)
        4. generate_report(data)
         │
         ▼
    Executor
    └── execute_step(geocode) → (32.77, -96.79)
    └── execute_step(get_tapestry) → [segments]
    └── execute_step(generate_insights) → "insights"
    └── execute_step(generate_report) → PDF URL
         │
         ▼
    Verifier
    └── verify(result) → Valid ✓
         │
         ▼
    Response: "Report generated! [Download]"
```

## Event Streaming

During execution, agents emit events for real-time transparency:

### Event Types

| Event | Description |
|-------|-------------|
| `thinking` | Agent is reasoning |
| `plan_created` | Planner finished plan |
| `step_start` | Starting a plan step |
| `tool_call` | Calling a tool |
| `tool_result` | Tool returned result |
| `step_complete` | Step finished |
| `generating` | Generating content |
| `complete` | Task finished |
| `error` | Error occurred |

### Event Format

```json
{
  "type": "tool_call",
  "timestamp": "2024-12-11T10:30:00Z",
  "data": {
    "tool": "geocode",
    "input": {"address": "123 Main St, Dallas, TX"},
    "progress": 25
  }
}
```

### SSE Stream Example

```
event: thinking
data: {"step": "Understanding your request", "progress": 10}

event: plan_created
data: {"summary": "Generate Tapestry report", "steps": 4}

event: tool_call
data: {"tool": "geocode", "input": {...}, "progress": 25}

event: tool_result
data: {"tool": "geocode", "success": true, "progress": 30}

event: tool_call
data: {"tool": "get_tapestry", "input": {...}, "progress": 40}

event: tool_result
data: {"tool": "get_tapestry", "success": true, "progress": 60}

event: generating
data: {"step": "Creating PDF report", "progress": 80}

event: complete
data: {"response": "...", "files_created": [...], "progress": 100}
```

## Task Classification

The Orchestrator classifies requests using GPT-4o-mini:

### Classification Prompt

```
You are a task classifier for MarketInsightsAI.
Classify user requests into one of these types:
- chat: General questions, greetings, help
- tapestry: Demographic/Tapestry reports
- marketing: Marketing content generation
- image: Image generation
- map: Location/geocoding queries
- research: Information gathering

Extract entities:
- Store names or addresses
- Segment codes (A1, D5)
- Specific locations

Return JSON only.
```

### Classification Result

```json
{
  "task_type": "tapestry",
  "confidence": 0.95,
  "entities": {
    "address": "123 Main St, Dallas, TX",
    "store_name": null
  }
}
```

## Implementing New Agents

### Adding a Specialist Agent

```python
from app.agents.base import BaseAgent

class CompetitorAgent(BaseAgent):
    """Analyzes competitor landscape."""

    def __init__(self):
        super().__init__(
            name="competitor",
            description="Analyzes nearby competitors"
        )

    async def execute(self, context: AgentContext) -> AgentResult:
        location = context.get("location")

        # Find nearby competitors
        places = await self.registry.execute(
            "find_nearby_places",
            {"location": location, "category": context.get("business_type")}
        )

        # Analyze competition
        analysis = await self.analyze_competitors(places)

        return AgentResult(
            success=True,
            data={"competitors": places, "analysis": analysis}
        )
```

### Registering the Agent

```python
# In app/agents/__init__.py
from .competitor import CompetitorAgent

def register_agents():
    orchestrator.register_specialist("competitor", CompetitorAgent())
```

## Configuration

### Agent Settings

```python
# app/config.py
class AgentSettings:
    # Classification model (fast, cheap)
    classification_model: str = "gpt-4o-mini"

    # Execution model (capable)
    execution_model: str = "gpt-4o"

    # Maximum steps per plan
    max_plan_steps: int = 10

    # Timeout per tool (seconds)
    tool_timeout: int = 60

    # Retry attempts
    max_retries: int = 3
```

### Feature Flags

```python
# Enable/disable agent system
ENABLE_AGENT_V2: bool = True

# Fall back to legacy chat if agent fails
AGENT_FALLBACK_TO_LEGACY: bool = True
```

## Best Practices

### 1. Keep Agents Focused

Each agent should do one thing well:
- ✅ Planner only creates plans
- ✅ Executor only runs tools
- ❌ Don't mix planning and execution

### 2. Use Events for Progress

Always emit events during long operations:
```python
await self.emit_event("tool_call", {"tool": tool_name, "progress": 25})
result = await tool.execute(params)
await self.emit_event("tool_result", {"success": result.success, "progress": 30})
```

### 3. Handle Errors Gracefully

```python
try:
    result = await tool.execute(params)
except ToolError as e:
    await self.emit_event("error", {"message": str(e), "recoverable": True})
    # Try fallback or alternative approach
```

### 4. Respect Context Limits

- Pass only relevant context to each agent
- Summarize large results before passing forward
- Clear completed data from context

## Related Documentation

- [Tool Registry](/docs/concepts/tool-registry) - Available tools
- [Architecture](/docs/concepts/architecture) - System overview
- [Agent V2 API](/docs/api/endpoints/agent-v2) - API reference
