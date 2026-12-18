---
status: draft
audience: public-after-approval
source: owner-provided Cerebro generalization story and evaluation clarification
---

# Overcoming cross-hardware model generalization failures

## Situation

Cerebro needed to classify motor imagery across EEG acquisition systems with different sampling rates, electrode configurations, noise, and recording conditions. Initial target-hardware results of approximately 46–49% macro F1 exposed a generalization problem.

## Action

Janardhana investigated input preparation instead of immediately increasing model complexity. He redesigned MNE/PySpark preprocessing, including artifact removal, referencing, ICA, filtering, channel alignment, resampling, and baseline correction. Inputs were standardized to five channels (FZ, C3, CZ, C4, PZ) at 128 Hz. He evaluated EEGNet, EEG Conformer, and ShallowConvNet and tracked experiments in MLflow.

Initial training used PhysioNet; target evaluation used BCI Competition IV-2a, with additional lab recordings for verification. Target hardware was excluded from initial training. A 150-shot target-domain calibration stage was also used before the experimental system used the calibrated model.

## Outcome and limits

The broader project reports 78.9% macro F1. The exact relationship of this result to calibration and the initial baseline's evaluation conditions is unresolved. Do not describe 78.9% as zero-shot or imply preprocessing alone produced the improvement. Do not claim confirmed calibration/test separation until clarified.

## Lesson and relevance

Janardhana describes learning to investigate data representation and evaluation conditions before treating model complexity as the solution. Use for experimental reasoning, learning from weak initial results, heterogeneous sensor processing, and data-centric ML. Explain the work as investigation and iteration, not a single isolated change with proven causal effect.
