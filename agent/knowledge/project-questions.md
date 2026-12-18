# Project clarification questions

These are review questions for Janardhana, not knowledge to include in public answers. Answer in any order; short answers are sufficient. No need to disclose private datasets, employer information, or credentials.

## For every project

1. Was it solo or a team project? Which components did you personally own?
2. What was demonstrated or deployed, who used it, and what remains a design target?
3. What was one difficult decision or bug, what did you do, and what did you learn?

## Project Cerebro

Answered: collaborative project with Janardhana as primary architect/implementer; teammates gathered data and helped set up agent workflows. Evaluation used recorded human EEG, not paralyzed patients. PhysioNet was used for initial training, BCI IV-2a for target evaluation, and lab recordings for additional verification. Inputs were standardized to five channels at 128 Hz; 150-shot adaptation was used. Three new technical stories and the timestamp-tracing story are linked in the project record.

Remaining questions, for later refinement:

1. Was 78.9% macro F1 measured after 150-shot calibration? What constitutes a shot, and how were calibration and final test subjects/epochs separated?
2. How do the earlier 140,000+ trials and the clarified 36,586 epochs relate? Which count is appropriate publicly?
3. Were there eight A100 GPUs or eight nodes, and how many GPUs per node?
4. What starts and ends the consumer processing timer? Were the before/after workloads comparable? What were the separate TensorRT inference benchmark conditions?
5. What were the evaluation-gate thresholds, and did they block registry promotion, automated deployment, or another step?
6. Which of the six agents were implemented and tested? No need to reconstruct the unspecified handshake mechanism.
7. How should the lab relationship and public versus private recording sources be described, without disclosing restricted data?

## Par$e

Answered through the owner-provided module: independent solo origin, local working pipeline, architecture principles, typed tools, worker queue, provenance, and reported evaluation on 50 synthetic forms. See projects/parse.md for scoped metrics and limitations.

Owner follow-up: the architecture diagram is current, evaluation data was fully independent, and the approximate $0.20/document refers to model token costs. No separate hardest-problem story is requested; use the existing architecture-design story. Retain the previously disclosed answer-key-fitted invoicing heuristic as an explicit limitation.

Optional remaining refinements:

1. Who established the evaluation ground truth, and was there a separate untouched check for the invoicing schedule heuristic?
2. How were recall and field accuracy denominators defined, and how were the seven incomplete documents counted?
3. Did the token-cost average include failed attempts and retries, and was it averaged over all 50 submissions or only completed documents?

## Code Sensei

Answered: owner implemented agents/MCP/assessment workflows and selected execution approach, not all evaluation infrastructure; diagram current; Python, Java, and JavaScript work; classmates used the system; 1M concurrency is a target only, with smaller simulated testing. The MCP story covers learning and persistence, not a specific bug.

Optional refinements for later: overall team arrangement; maximum tested concurrency, tools, metrics and duration; precise security test coverage; classmate count; experimentation start date if an exact historical timeline is desired. Do not invent these. Move on to Lead AI without requiring them now.

## Lead AI

Answered: solo independent project inspired by SDR conversations in April 2026; all seven agents/eight integrations functional; five parallel enrichment agents; diagram and demo current; 16 real/synthetic examples; a demonstration led to a referral and interview. No formal EliseAI relationship or commercial adoption is established.

Optional later refinements: baseline source and automated timing boundaries/distribution, exact real/synthetic split, quality evaluation rubric, and failure/retry behavior. Do not infer 10 real plus six synthetic leads from the tentative wording. No specific debugging incident or measured sales-conversion gain was supplied. Move on to Crowd Monitoring without requiring these refinements now.

## Crowd Monitoring System

Answered: collaborative undergraduate work requested by college administration; Janardhana owned homography and fine-tuning, contributed to integration/evaluation, and reports first authorship. Tested at actual college events. Prefer reported 90% mAP@0.5; withhold undefined 92.1% accuracy. The reference-paper title supplied earlier is not his publication.

Owner follow-up confirms approximately 7,000 human-pose images, a 70% training / 20% testing / 10% validation split, heads-only fine-tuning with frozen backbone, no final LiDAR implementation, and no medical-imaging component. Publication identity is established; the owner confirms a best paper presentation award at IEEE NMITCON 2024. A conceptual diagram has been drafted.

Optional refinements: exact dataset/annotations and split construction/training settings; automated geometry and metric-scale method; distance-improvement baseline/validation; benchmark hardware and scope; original diagram; whether alerts actually reached staff. Do not invent these or the incomplete negative-feedback anecdote. Proceed to NYU Enrolls now.

## NYU Enrolls

Answered: collaborative academic project; owner implemented point-based/timestamp preference prioritization, backend, infrastructure, and testing. Approximately 100 classroom users; simulated 10,000-user infrastructure test; reported 30% comparative regression-testing improvement. Professor facilitated stakeholder collaboration and technical recommendations. No official integration, deployment, or policy adoption established.

Optional refinements: priority formula, point budget, tie-breakers/concurrency handling; benchmark definition/protocol; whether waitlisting holds were a separate prototype feature; search/admin tooling scope; original architecture diagram. Do not reconstruct production changes from the older story.
