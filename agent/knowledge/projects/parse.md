---
status: draft
audience: public-after-approval
primary_source: owner-provided Par$e origin story and consolidated technical module
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# Par$e

## Source policy

Owner-provided clarifications below take precedence over the project card. The supplied technical module includes claims of prior conversation recovery and repository verification; those are source-text claims, not actions performed by Hobbes or independently verified in preparing this record. No older detail-page writeups were imported, code executed, or benchmarks reproduced. Overall publication approval remains pending.

## Card summary

Built an evidence-backed order-form extraction system that turns tenant-scoped PDFs and SKU catalogs into validated, auditable order data.

## Card-reported contributions and results

- Built an asynchronous FastAPI and PostgreSQL pipeline that preprocesses PDFs, extracts document structure, and uses OCR only when deterministic quality checks call for it.
- Added focused Claude agents for document analysis, SKU mapping, term triage, and commercial-term applicability, with narrow typed evidence retrieval tools and guarded finalization.
- Implemented deterministic normalization, provenance tracking, conservative term inheritance, reconciliation, and bounded semantic review so uncertain values remain explicit instead of being guessed.
- Evaluated the full pipeline against 50 held-out forms: 100% SKU precision, 87.9% SKU recall, and 100% accuracy on quantity, currency, unit price, listed value, service dates, and payment terms for matched items.

## Technologies listed on the card

Python, FastAPI, PostgreSQL, Claude, React, PyMuPDF, Tesseract

## References

- Repository: https://github.com/JANARDHANAREDDYMS/Parse
- Portfolio: /projects/parse
- Architecture reference: /projects/parse/parse_architecture.svg
- Local architecture asset: present.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Origin and ownership

Par$e is an independent solo project. Janardhana conceived the solution, designed the architecture, and implemented its components. A conversation with two professionals at a networking event introduced problems with multi-page relationships, verifying extracted values, and spending heavily on models without reliably solving document-understanding tasks.

Do not disclose the company or individuals. Do not imply commissioned work, a formal collaboration, customer adoption, or commercial deployment. The supplied module describes a working local implementation with a React/Vite dashboard and FastAPI backend.

### Architectural principles and workflow

Design priorities: cost-aware processing, selective LLM reasoning combined with deterministic code, and source traceability. These are supported design intentions; do not assert measured cost superiority over another system.

Workflow: PDF preprocessing → Claude document analysis → parallel SKU mapping and commercial-term analysis → deterministic normalization and validation → persisted results/evidence/versioned artifacts → API delivery.

- Preprocessing includes native text, layout blocks, tables, page rendering, and conditional OCR.
- LLM tasks: interpreting unstructured content, cross-page relationships, commercial terms, ambiguous descriptions, and potential SKU matches.
- Deterministic tasks: decimal monetary arithmetic, normalization, catalog integrity, identifier validation, organization-scoped access checks, output validation, and artifact persistence/versioning.
- Agents use narrowly scoped typed tools tied to individual processing requests; server-side code validates returned or selected identifiers. These are controls, not a guarantee that all security or correctness failures are impossible.
- PostgreSQL acts as a durable job queue with FOR UPDATE SKIP LOCKED for concurrent job acquisition; fan-out/fan-in coordinates independent branches and persists intermediate artifacts.
- Organization IDs scope multi-tenancy. Provenance connects structured outputs to persisted source evidence.
- SKU outcomes include MATCH, NO_MATCH, and AMBIGUOUS. Final business statuses include COMPLETED, REVIEW_REQUIRED, and FAILED_VALIDATION. Do not equate those statuses with evaluation-harness completion without further evidence.

### Reported evaluation

The supplied module describes a full-pipeline HTTP API evaluation on 50 synthetic order forms, using seven workers and held-out ground truth. Janardhana confirms that the evaluation set was fully independent of development data. Ground-truth authorship remains unspecified. The previously disclosed answer-key-fitted invoicing schedule heuristic remains a field-specific exception to claims of independent validation; the independence confirmation does not erase that limitation.

| Metric | Reported result | Scope |
| --- | --- | --- |
| Produced SKU matches | 116 | Reported correct produced matches |
| SKU precision | 100% | Correctness of produced matches, not document-wide accuracy |
| SKU recall | 87.9% | Recovery of expected matches; exact denominator/scoring needs confirmation |
| Document completion | 43/50 (86%) | Seven documents did not complete |
| Processing cost | Approximately $0.20/document | Owner confirms model token costs only; not total hosting/compute cost. Averaging denominator and retry inclusion remain unspecified. |

Reported field accuracy among matched items: quantity, currency, unit price, total listed value, service start/end dates, and payment terms each 100%; invoicing frequency 55.2%; invoicing schedule type 34.5%. Do not collapse these into “100% extraction accuracy.”

The invoicing_schedule_type implementation used a heuristic fitted to the evaluation answer key. Its result is not independently validated evidence of generalizable extraction. Do not hide this limitation or generalize the result to unfamiliar forms.

The supplied account attributes incomplete documents to API timeouts, invalid agent outputs, and evaluation-harness shutdown timing. Exact counts per cause, retry behavior, and whether all failures were included in recall need confirmation. Do not claim all seven failed for the same reason or infer the exact effect on recall from completion rate alone.

### Limitations and next improvements

Improve document completion, unfamiliar-format generalization, ambiguous/missing evidence handling, and cost efficiency. Replace dataset-specific invoicing heuristics with evidence-grounded extraction and assess on unseen examples. Janardhana confirms the portfolio architecture diagram is current. No commercial deployment is established.

### Related story

[Origin and architecture principles](../stories/parse-origin.md): initiative, solo ownership, business-problem discovery, deterministic versus LLM task allocation, and auditable AI.

## Review status

Solo ownership, independent origin, current architecture diagram, independent evaluation set, and token-only cost scope are owner-confirmed. The owner elected not to supply a separate hardest-problem anecdote. Use the documented architecture story without labeling it his hardest challenge or inventing a troubleshooting sequence. See ../project-questions.md for remaining scoring and cost-denominator details. No runtime integration has been made.
