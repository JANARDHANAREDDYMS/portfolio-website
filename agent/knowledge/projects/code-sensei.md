---
status: draft
audience: public-after-approval
primary_source: owner-provided Code Sensei consolidated module
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# Code Sensei

## Source policy

Owner clarifications below take precedence over earlier card claims, particularly capacity and personal ownership. Card copy is historical source material, not independent verification. The supplied account's references to previous discussions do not mean Hobbes retrieved those discussions. No detail-page writeups or repository implementation were inspected for this update.

## Card summary

Built an agentic AI-powered interview platform that generates personalized technical assessments by reasoning over user prompts and historical performance, using multi-agent LLM workflows with explicit role separation, contextual memory, and constrained generation.

## Card-reported contributions and results

- Built an agentic interview platform with Assessment and Hint Agents and external DynamoDB/Redis state. One million concurrent users was an architecture target, not a measured production or load-test result.
- Implemented progressive hint level tracking per question constraining the Hint Agent across three tiers from conceptual nudges to pseudocode, combined with controlled context retrieval loading only the current question, latest code submission, execution result, and prior hints per request, preventing solution leakage while minimizing prompt token usage.
- Built isolated code execution environments using ECS Fargate with CPU and memory caps, network restrictions, and prebuilt language containers, tested adversarially with prompt injection attacks including role bypass and session manipulation until the model consistently redirected users toward reasoning rather than revealing solutions.
- Designed end-to-end CI/CD pipelines using AWS CodePipeline and CodeBuild to automatically test, build Docker images, and deploy microservices to EKS, with CloudWatch monitoring and structured logging across every agent transition.

## Technologies listed on the card

MCP, DynamoDB, OpenSearch, EKS, ECS

## References

- Repository: https://github.com/JANARDHANAREDDYMS/code-sensei
- Portfolio: /projects/code-sensei
- Architecture reference: /projects/code-sensei/architecture.png
- Local architecture asset: present.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Motivation

Interview preparation with friends highlighted a gap between solving coding exercises and a dynamic interview: contextual hints, explaining reasoning, discussing decisions, and receiving guidance without the complete answer. Code Sensei aimed to reproduce that interactive problem-solving experience, not simply provide another problem repository. Do not imply a formal comparative study of competing platforms.

### Personal ownership

Janardhana designed and implemented the Assessment Agent, Hint Agent, custom MCP servers/tools, and assessment-generation workflow; selected the isolated-execution approach; and integrated agent workflows with the platform. Evaluation infrastructure and broader system setup were outside his primary ownership. The source does not explicitly specify the overall team arrangement; do not call the entire project solo or attribute others' infrastructure to him. Earlier card bullets phrased as personal ownership of every platform component must be read with this qualification.

### Working flow and agent behavior

Candidates start assessments, receive questions, write and submit code, receive execution/evaluation results, request hints, and refine solutions. Working execution supports Python, Java, and JavaScript; do not add Go from older writeups.

The Assessment Agent uses assessment context and custom MCP tools to retrieve question-related information rather than embedding the whole question bank in its prompt. Do not invent an exact personalization algorithm.

The Hint Agent uses controlled context retrieval and three progressive tiers: an observation or direction, more specific algorithmic guidance, and stronger implementation-oriented help without unnecessary full-solution disclosure. Janardhana tested attempts to manipulate the agent into revealing solutions or bypassing behavior. Do not claim a guarantee against solution leakage or invent exact adversarial test cases.

### Architecture and scale

The owner confirms the architecture diagram is current. It shows CloudFront/S3, Cognito, Bedrock assessment and hint agents, MCP components, OpenSearch, DynamoDB state, SQS/Lambda, and ECS Fargate execution. The owner additionally describes EKS and Redis. The diagram's Python/JavaScript labels are not an exhaustive language list; the owner confirms Java execution too.

One million concurrent users is an architectural objective only. Janardhana conducted simulated infrastructure load testing at a smaller workload, which the infrastructure handled. Exact concurrency, tool, duration, metrics, and tested scope remain unknown. Do not claim one million actual or simulated concurrent users, demonstrated end-to-end capacity, guaranteed linear scaling, or production adoption at that scale.

### Usage and testing

Classmates preparing for interviews used the working platform; no adoption count was supplied. Isolated code-execution controls were tested, but exact controls/test cases and security assessment scope are unspecified. Do not claim comprehensive sandbox security, certification, commercial operation, or ownership of all evaluation work.

### Related story

[Learning MCP in an immature ecosystem](../stories/code-sensei-mcp-learning.md): official documentation, independent learning, persistence, and tool integration. No individual root-cause/fix incident was supplied.

## Review status

Owner-provided scope, languages, architecture currency, classmate usage, and target-versus-tested distinction are recorded above. Overall publication approval remains pending. Optional unknowns are in ../project-questions.md; they do not require blocking the next project's draft.
