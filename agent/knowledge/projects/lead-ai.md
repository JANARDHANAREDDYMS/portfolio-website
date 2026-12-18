---
status: draft
audience: public-after-approval
primary_source: owner-provided LeadAI consolidated module
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# Lead AI

## Source policy

Owner clarifications below take precedence over earlier card copy. No detail-page writeups were imported, implementation inspected, or benchmarks reproduced for this update. References in the supplied text to previous conversations or attempted web access are source-text statements, not actions performed by Hobbes. Overall publication approval remains pending.

## Card summary

LeadAI is an independently developed, working multi-agent sales intelligence platform that researches prospects and produces research-grounded personalized outreach. The earlier card's EliseAI wording does not establish employment, a commission, a customer relationship, or adoption by EliseAI.

## Card-reported contributions and results

- Automated SDR research across ICP qualification, current pain signals, and personalized first-touch outreach, reducing a roughly 45-minute manual workflow to under 90 seconds.
- Integrated 8 public APIs including Exa AI, SEC EDGAR, Adzuna Jobs, Census ACS, FRED, HUD Fair Market Rents, NewsAPI, and WalkScore for company, market, property, and hiring intelligence.
- Built 7 LangGraph agents for identity, company, market, property, values, scoring, and outreach, including a Claude Sonnet tool-calling loop that plans and stops its own company research.
- Shipped a full-stack system with FastAPI, React + Vite, PostgreSQL, SSE live streaming, APScheduler, and 16 representative test leads across target and disqualified segments.

## Technologies listed on the card

FastAPI, LangGraph, PostgreSQL, React, Vite

## References

- Repository: https://github.com/JANARDHANAREDDYMS/LeadAI
- Portfolio: /projects/lead-ai
- Architecture reference: /projects/lead-ai/leadOS_system_architecture_v2.svg
- Local architecture asset: present.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Motivation and ownership

At a networking event in April 2026, Janardhana spoke with SDRs from several startups who described spending substantial time researching prospects instead of engaging with them. He independently built LeadAI to automate the research underlying personalized outreach, rather than merely generate emails.

This was entirely a solo project: problem discovery, architecture, agent orchestration, external API integrations, enrichment, outreach generation, backend, frontend, testing, and demonstration. It was not commissioned work. April 2026 is the origin-event date, not a confirmed completion or launch date.

### Working system

Initial lead information triggers seven LangGraph agents, including five enrichment agents that execute in parallel. Independent research outputs are consolidated into a structured profile and used for personalized outreach. The owner confirms all seven agents and eight integrations work and that the portfolio architecture and demonstration represent the current system.

Uses Claude Sonnet with native tool calling and ReAct-style research; FastAPI, PostgreSQL, APScheduler, and React/TypeScript, with SSE for incremental progress updates. The card lists identity, company, market, property, values, scoring, and outreach agents. Do not invent individual dependency relationships beyond those described or infer that all seven run concurrently.

### Evaluation and timing

Owner reports approximately 45 minutes per lead for manual research versus under 90 seconds for automated research. Exact timing methodology, timing boundaries, baseline source, run distribution, and quality rubric remain unspecified. Present as a reported result, not a controlled benchmark or guaranteed response time. Parallelism is an architectural rationale, not an isolated measured causal contribution to the entire improvement.

Evaluation used 16 real and synthetic examples. The exact breakdown is unconfirmed; do not adopt the pasted text's tentative interpretation of 10 real and six synthetic leads. Real examples involved public professional/company information; synthetic examples provided controlled scenarios. Do not reproduce lead identities or raw personal records in public answers.

### Feedback and adoption

Janardhana demonstrated the system to one of the sales professionals who inspired it. That professional forwarded his résumé to their engineering manager, leading to an interview opportunity. This is a genuine owner-reported qualitative outcome, not evidence of paying customers, organization-wide deployment, a job offer, or increased sales conversion. Do not identify the professional or startup without approval, or infer that the startup was EliseAI.

### Limitations and potential improvements

External data can be incomplete or stale; APIs may fail or rate-limit; identity resolution and LLM synthesis may be inaccurate; outreach quality depends on evidence. These are potential architectural risks, not a list of observed incidents. Human review should precede outreach sending. Generated outreach does not establish that autonomous sending is implemented or authorized.

Potential improvements include source verification, identity resolution, failure handling, systematic research-quality evaluation, and eventual evaluation against real sales outcomes. No conversion-rate benefit or formal quality score was supplied.

### Related stories

- [Networking conversation to working product](../stories/lead-ai-initiative.md): initiative, customer discovery, solo ownership, referral and interview outcome.
- [Parallel research orchestration](../stories/lead-ai-parallel-orchestration.md): explicit dependencies, parallel enrichment, consolidation, and SSE. An architectural decision, not a fabricated debugging incident.

## Review status

The project is substantially documented from owner-provided material. Remaining timing and quality-evaluation details are optional refinements in ../project-questions.md. No specific debugging incident was supplied. Draft files are not connected to the live assistant.
