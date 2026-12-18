---
status: draft
audience: public-after-approval
primary_source: owner-provided NYU Enrolls consolidated clarification
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# NYU Enrolls

## Source policy

The owner's consolidated clarification takes precedence over earlier card copy and earlier accounts of production integration. No implementation or benchmarks were independently inspected. Older detail-page writeups are excluded. The original card claims below are retained as historical source material and must not be repeated where superseded by the clarification.

## Card summary

Developed and optimized a course enrollment system using Django and PostgreSQL, incorporating natural language search, resulting in 30% faster enrollment processing.

## Card-reported contributions and results

- Diagnosed a correctness bug in a live university enrollment system where the waitlisting queue produced incorrect priority ordering under concurrent load, redesigned the schema, and implemented a priority queue based approach that fixed ordering guarantees.
- Built natural language search over the course catalog using Django and PostgreSQL full-text search, reducing enrollment processing time by 30% and enabling administrators to adjust 100+ courses per semester.
- Designed unit and integration tests within the CI/CD pipeline and improved system scalability through Docker based containerization and AWS EKS orchestration, supporting 10,000+ concurrent users.
- Collaborated directly with NYU IT to integrate the corrected waitlisting solution into the university's primary enrollment system, shipping a production fix under real operational constraints.

## Technologies listed on the card

Django, PostgreSQL, AWS EKS, Docker, GCP, Pandas, scikit-learn

## References

- Repository: https://github.com/JANARDHANAREDDYMS/nyuenrolls
- Portfolio: /projects/nyu-enrolls
- Architecture reference: /projects/nyu-enrolls/architecture.png
- Local architecture asset: missing; do not describe unseen architecture.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Motivation and policy

Collaborative academic project exploring an alternative to timestamp-only course waitlisting. In the owner's account, a student could join many course waitlists early without expressing which courses mattered most. The team proposed a point-based mechanism combining registration time and relative course preference. Describe improved fairness as the objective, not a formally proven or measured outcome, and do not claim timestamp ordering itself was a concurrency bug.

The 20-course and 30-second examples illustrate the policy concern; they are not confirmed incidents or verified limits of current NYU policy. Do not generalize the account into a claim about all present university enrollment rules.

### Ownership and implementation

Janardhana personally implemented waitlist prioritization with a priority queue, backend functionality, processing logic, and supporting infrastructure. He conducted regression and simulated load testing and communicated the approach to stakeholders. The broader stack included Django, PostgreSQL, Docker, and AWS EKS. Do not call the whole project solo.

Exact point formula, budget constraints, tie-breaking, and concurrency controls are unspecified. Do not invent a strategy-proof mechanism, serializable transaction implementation, or guarantees of fair allocation. Natural-language search and administrative tooling appear in older card copy but their exact scope and causal relationship to timing results have not been clarified.

### University collaboration and deployment correction

After reviewing the team's work, the professor encouraged collaboration with university program directors and IT personnel. The team explained the proposed implementation, provided technical feedback, and recommended improvements.

The owner explicitly confirms that their code was NOT integrated into or deployed in NYU's official enrollment system. Do not describe a shipped production fix, official adoption of the policy, or a completed integration. Earlier language about integration and removing Tandon waitlisting holds is superseded as evidence of deployment; whether holds were a separate prototype feature remains unresolved.

### Usage and evaluation

- Approximately 100 students used the application in a classroom setting, providing feedback. This is actual project usage, not official university-system traffic.
- Owner reports simulated infrastructure load testing involving 10,000 concurrent users. It is not 10,000 actual student users, and it does not establish every user completed an end-to-end workflow at an acceptable latency.
- Approximately 30% faster processing is a reported comparative regression-testing result. Baseline, workload, hardware, latency/throughput definition, duration, tool, and measurement procedure are unspecified. Do not attribute the entire improvement to search or the points policy, or present it as a production outcome.
- The system remained a separate working alternative implementation.

### Related story

[Rethinking course waitlist prioritization](../stories/nyu-enrolls-prioritization.md): examining the policy behind an algorithm, implementing an alternative, evaluating with students, and communicating recommendations.

## Review status

The project is substantially covered by owner-provided information. Unresolved details are optional refinements in ../project-questions.md. The architecture image is still missing. This draft is not connected to the live assistant.
