---
status: draft
audience: public-after-approval
primary_source: owner-provided Cerebro clarification
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# ProjectCerebro

## Source policy

Owner clarifications below take precedence over the earlier card copy. Card claims are retained for source comparison only; they must not override the patient-testing limits, calibration distinctions, or unresolved measurements. No detail-page implementation narrative has been imported. This file remains a draft for overall publication approval.

## Card summary

Historical card wording below is superseded where it suggests actual patient testing. Use the owner-confirmed public summary instead.

Built a real-time cross-hardware EEG Brain-Computer Interface that reads non-invasive brain signals from paralyzed patients and predicts which direction they intend to move.

## Card-reported contributions and results

- Architected a distributed BCI pipeline that reads brain signals non-invasively from paralyzed patients and predicts which direction they intend to move, ingesting 2048 Hz multi-channel EEG via Kafka, MNE, and Spark within 500ms latency across a polyglot store of Cassandra, MongoDB, Redis, and pgvector.
- Engineered a cross-hardware transfer learning ensemble using EEGNet, EEG Conformer, and ShallowConvNet with Platt scaling, pretrained on 140,000+ labeled trials across 162 subjects and achieving 78.9% macro F1 on held-out cross-hardware test data versus a 46.7% zero-shot baseline.
- Trained the ensemble across 8 A100 nodes using PyTorch DDP with torchrun, batch size 64 per GPU, and NCCL gradient synchronization for rapid cross-hardware iteration, then optimized inference with TensorRT FP16 on A100 GPU, reducing latency from 250ms to 40-50ms, an 80%+ reduction over the baseline FastAPI PyTorch serving pipeline.
- Built six autonomous LangGraph agents handling real-time signal quality assessment, calibration triggering, ensemble inference routing, RAG-based explainability via pgvector cosine similarity search, session health monitoring, and automated clinical report generation within the sub-500ms inference cycle.
- Built an automated MLflow evaluation gate that blocked model promotions failing cross-hardware macro F1 thresholds before reaching the serving layer, catching two bad models that passed single-device validation but failed on unseen hardware.

## Technologies listed on the card

PyTorch, Spark, Delta Lake, FastAPI, LangGraph, Kafka, MLflow, pgvector

## References

- Repository: https://github.com/JANARDHANAREDDYMS/projectcerebro
- Portfolio: /projects/projectcerebro
- Architecture reference: /projects/projectcerebro/projectcerebro_architecture.html
- Local architecture asset: present.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Public summary and validation scope

Cerebro is an experimentally evaluated brain-computer interface platform designed to decode motor intentions from EEG signals. Individuals with motor impairments, including paralyzed patients, are intended future beneficiaries. Evaluation used previously recorded EEG from human participants and experimental labels. No clinical validation, hospital deployment, live patient demonstration, or patient control of physical devices was conducted.

Janardhana describes collaboration with the NBI Neuroinformatics Lab to obtain relevant EEG recordings and additional verification data. Do not imply a formal employment relationship, clinical partnership, or endorsement. The exact relationship between publicly available recordings and the separately described private dataset needs clarification.

### Ownership

This was a collaborative project. Janardhana was the primary technical contributor: he designed the complete system architecture, implemented most components, directed technical decisions, and integrated the system. Teammates primarily gathered data sources and helped set up the agentic workflow. Do not call it a solo project or attribute every component exclusively to him.

### Data and preprocessing

- Sources described: PhysioNet EEGMMIDB (64 channels, 160 Hz), BCI Competition IV-2a (22 EEG channels, 250 Hz), and additional lab recordings described elsewhere as acquired at 2048 Hz. Do not assume every source was ingested live at 2048 Hz.
- Built preprocessing with MNE and PySpark: artifact removal, common average referencing, ICA, filtering, channel alignment, resampling, baseline correction, and epoch extraction.
- Standardized inputs to FZ, C3, CZ, C4, and PZ at 128 Hz; standardized epoch tensor shape: (5, 512).
- Owner reports processing 36,586 epochs across 162 subjects. The earlier card's 140,000+ labeled trials is unresolved; do not use these counts interchangeably or infer augmentation details.
- Evaluated EEGNet, EEG Conformer, and ShallowConvNet; used MLflow for experiment tracking.

### Cross-hardware evaluation and adaptation

- Initially trained on PhysioNet; primary target evaluation used BCI Competition IV-2a, with additional lab-data verification.
- Target hardware was excluded from initial training. Initial cross-hardware baseline was approximately 46–49% macro F1, with 46.7% cited in the earlier experiment account.
- Owner reports improved performance of 78.9% macro F1 and a 150-shot target-domain calibration stage before use in the experimental system.
- The precise relationship of the 78.9% result to calibration remains unresolved. Do not label 78.9% zero-shot performance, claim a controlled like-for-like improvement, or attribute the entire gain to preprocessing.
- Exact subject splits, calibration sample definition, final test separation, and leakage controls still need confirmation. Do not assume that excluding hardware from initial training establishes separation between later calibration and testing.

### Training and system architecture

Used PyTorch DDP and reported infrastructure involving eight A100 nodes; confirm nodes versus GPUs and GPUs per node before elaborating. Architecture involved Kafka, Cassandra, MongoDB, Redis, and PostgreSQL/pgvector. Six agents coordinated system functions; the exact implemented and tested scope of each remains to be confirmed. Separate deterministic processing and model inference from agentic coordination.

### Performance measurements

- Kafka consumer processing: approximately 3–5 seconds in Python, reported under 500ms after a Go/goroutine rewrite. Measurement boundaries and workload comparability remain unspecified; do not call this end-to-end latency.
- Model inference: approximately 250ms to 40–50ms using TensorRT FP16 on NVIDIA infrastructure. Treat this separately from consumer processing, and confirm the benchmark conditions before detailed comparison.
- Do not add these timings or assert all six agents execute within a verified sub-500ms end-to-end budget.
- GIL contention was a concern, not a conclusively profiled root cause. CPU concurrency improvements do not directly accelerate GPU kernels.

### Reliability

Implemented MLflow evaluation gates using macro F1 requirements and unseen-hardware validation. Owner reports two models passed single-device testing but failed unseen-device validation and were blocked from promotion. Thresholds, rejected versions, and whether the gate controlled registry promotion or automated deployment remain unspecified.

## Review status

Ownership and recorded-data rather than patient validation are owner-confirmed. Remaining questions are listed in ../project-questions.md. No model or live assistant has been connected to this draft.

## Related owner-provided story

[Tracing an agent coordination error](../stories/cerebro-agent-debugging.md): Janardhana used timestamp logs to visualize agent execution, trace a coordination error, and fix it. Relevant to debugging, observability, and agent orchestration. The specific synchronization mechanism and failure symptoms are not established; do not reconstruct them.

- [Cross-hardware generalization](../stories/cerebro-generalization.md): data-centric experimentation and target-domain adaptation.
- [Go consumer rewrite](../stories/cerebro-go-consumer.md): consumer-side performance engineering.
- [Model evaluation gates](../stories/cerebro-evaluation-gates.md): automated checks for unseen-hardware failures.
