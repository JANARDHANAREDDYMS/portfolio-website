---
status: draft
audience: public-after-approval
source: owner-provided LeadAI orchestration decision
---

# Parallel enrichment with explicit dependencies

## Decision

Lead research involves independent external API and LLM tasks. Janardhana designed a seven-agent LangGraph workflow with five enrichment agents executing in parallel, followed by consolidation and downstream outreach generation. SSE from FastAPI to React/TypeScript exposes incremental progress while processing continues.

## Rationale

Independent tasks do not need artificial sequential dependencies. Modeling where tasks can run concurrently and where outputs must join avoids unnecessary cumulative waiting. SSE provides visibility; it does not itself make the backend computation faster.

## Result and limits

The overall system reportedly researches leads in under 90 seconds. No sequential-versus-parallel benchmark or isolated speedup was supplied. Do not invent a prior failed implementation, specific bug, concurrency cap, or exact per-agent timing. Not all seven agents are described as concurrent.

## Relevant use

Use for orchestration, fan-out/fan-in, async external research, latency-aware architecture, and progress streaming. This is a design story, not a root-cause debugging anecdote.
