---
status: draft
audience: public-after-approval
source: owner-provided NYU Enrolls policy and collaboration story
---

# Rethinking course waitlist prioritization

## Situation

Janardhana's team identified that timestamp-only course waitlisting did not express how much an individual student valued each course. Correctly executing first-come-first-served ordering did not necessarily meet the team's desired allocation objective.

## Action

The team designed a point-based alternative combining timestamps and course preferences. Janardhana implemented the priority-queue-based mechanism, backend, and supporting infrastructure, and participated in regression/load testing and stakeholder discussions. The professor encouraged collaboration with program directors and IT personnel, to whom the team explained the implementation and offered recommendations.

## Outcome

Approximately 100 students used the application in a classroom environment. Owner reports simulated infrastructure testing at 10,000 concurrent users and approximately 30% faster processing in comparative testing, with methodology details unspecified. The university did not deploy or integrate the team's code. Do not claim policy adoption, removal of production holds, a proven fairness gain, or a corrected live concurrency incident.

## Lesson and relevance

The owner's lesson is to examine whether a policy optimizes the desired user outcome rather than merely speed up its implementation. Use for algorithm design, allocation tradeoffs, ownership, stakeholder communication, and questioning assumptions. Do not invent the priority formula, budget constraints, professor quotes, or student feedback statistics.
