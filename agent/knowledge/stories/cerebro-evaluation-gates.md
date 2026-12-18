---
status: draft
audience: public-after-approval
source: owner-provided Cerebro evaluation-gate story
---

# Preventing model promotion after unseen-hardware evaluation failures

## Situation

Cerebro's intended cross-hardware operation meant strong single-device validation was insufficient for selecting a model. A model could pass familiar-device checks while failing on an acquisition device excluded from initial training.

## Action

Janardhana implemented automated MLflow evaluation gates with macro F1 requirements and unseen-hardware validation. Models failing the criteria were blocked from progressing through promotion.

## Outcome

The checks caught two models that passed single-device testing but failed unseen-device validation. Do not claim these models reached patients, caused incidents, or were rolled back from production.

## Limits

Exact thresholds, rejected model versions, test-split construction, and registry versus deployment integration remain unconfirmed. Do not invent an automated production release pipeline or guarantee that the gates detect every failure.

## Lesson and relevance

Use for ML reliability, evaluation under distribution shift, regression prevention, and translating intended operating requirements into automated checks. The owner's lesson is that evaluation should reflect expected operating conditions rather than rely only on an attractive validation score.
