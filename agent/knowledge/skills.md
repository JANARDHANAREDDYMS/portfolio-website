---
status: draft
audience: public-after-approval
source: owner-clarified project and experience records
---

# Skills mapped to evidence

Describe skills through concrete work, not unsupported proficiency rankings. A technology mention does not establish expert-level ability, production deployment, or sole ownership. Linked records define measurement limits and personal contribution.

| Skill area | Evidence | Personal contribution and scope |
| --- | --- | --- |
| Agentic AI and orchestration | [Cerebro](projects/projectcerebro.md), [Code Sensei](projects/code-sensei.md), [LeadAI](projects/lead-ai.md), [Par$e](projects/parse.md) | Cerebro architecture/integration; Code Sensei Assessment and Hint Agents; solo LeadAI orchestration and Par$e document workflows. Do not infer every project's agents share the same design. |
| MCP and constrained tool access | [Code Sensei](projects/code-sensei.md), [MCP story](stories/code-sensei-mcp-learning.md) | Implemented custom MCP servers/tools and assessment workflows. Par$e uses typed tools, but that alone does not establish MCP use there. |
| Backend engineering and APIs | [Par$e](projects/parse.md), [LeadAI](projects/lead-ai.md), [NYU Enrolls](projects/nyu-enrolls.md) | Solo FastAPI systems for Par$e/LeadAI; Django backend and waitlist logic for collaborative NYU Enrolls. |
| Distributed data processing | [Cerebro](projects/projectcerebro.md), [experience](experience.md) | MNE/PySpark EEG preprocessing, Kafka pipeline architecture, and teaching Kafka/Spark. |
| Concurrency and workflow design | [LeadAI](projects/lead-ai.md), [Par$e](projects/parse.md), [Go story](stories/cerebro-go-consumer.md) | Parallel enrichment, PostgreSQL job acquisition/fan-out/fan-in, and a Go Kafka consumer. Timing scopes remain project-specific. |
| ML engineering and experimentation | [Cerebro](projects/projectcerebro.md) | Input standardization, model experiments, MLflow tracking/gates, DDP training, and TensorRT FP16 optimization. Preserve calibration and benchmark qualifications. |
| Computer vision | [Crowd Monitoring](projects/crowd-monitoring-system.md), [experience](experience.md) | YOLO pose heads fine-tuning, ground-plane homography, integration/evaluation; Robolution work also describes YOLOv6. These are distinct projects. |
| Document AI and evidence grounding | [Par$e](projects/parse.md), [grading story](stories/nyu-grading.md) | Provenance, selective LLM reasoning, deterministic validation, and human review of source evidence. |
| Databases and data integrity | [Par$e](projects/parse.md), [LeadAI](projects/lead-ai.md), [Cerebro](projects/projectcerebro.md), [Toyota](stories/toyota-authorization.md) | PostgreSQL persistence/queueing, distributed-store architecture, catalog validation, and protected-document authorization. Do not imply all stores were used in all projects. |
| Cloud infrastructure | [Cerebro](projects/projectcerebro.md), [Code Sensei](projects/code-sensei.md), [NYU Enrolls](projects/nyu-enrolls.md) | Architecture/integration, selection of isolated execution, and Docker/EKS infrastructure/testing. Code Sensei's broader evaluation infrastructure was outside primary ownership; NYU changes were not officially deployed. |
| Full-stack and product engineering | [LeadAI](projects/lead-ai.md), [Par$e](projects/parse.md) | Solo frontend/backend implementation, React interfaces, and research-driven workflows; LeadAI SSE progress updates. |
| Algorithms and allocation policy | [NYU Enrolls](projects/nyu-enrolls.md) | Implemented priority-queue-based waitlisting incorporating timestamps and course preferences. No proven fairness or strategy-proofness claim. |
| Observability and debugging | [Cerebro tracing](stories/cerebro-agent-debugging.md) | Timestamp logging, execution visualization, tracing and fixing a coordination error. Exact synchronization mechanism is unspecified. |
| Technical communication and ownership | [experience](experience.md), [lecture](stories/nyu-kafka-spark-lecture.md), [LeadAI initiative](stories/lead-ai-initiative.md) | Teaching/mentoring, short-notice lecture, customer discovery, and independent delivery. |

When matching a role, explain specific overlaps and gaps. Do not convert project results into years of experience, credentials, or guaranteed role fit.
