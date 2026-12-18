---
status: draft
audience: public-after-approval
source: owner-provided Cerebro performance story
---

# Rewriting a performance-sensitive Kafka consumer in Go

## Situation and action

Janardhana observed approximately 3–5 seconds of processing latency in Cerebro's Python Kafka consumer. He investigated upstream consumer processing rather than assuming model inference was responsible. He rewrote the consumer in Go using goroutines while retaining Python for the machine learning components.

## Outcome

He reports processing latency below 500ms after the rewrite. This is a processing measurement with unconfirmed start/end boundaries, not an established end-to-end system latency. Benchmark workload and measurement conditions remain unspecified. Prefer the reported timings over an exact speedup claim.

## Technical explanation boundaries

GIL contention was a concurrency concern; no supplied profiling evidence conclusively isolates it as the root cause. Conventional GIL-enabled CPython constrains simultaneous Python bytecode execution within one interpreter, but interpreter configuration matters and many native numerical operations release the GIL. Do not generalize this limitation to all Python execution or all Kafka workloads.

- Threading can help I/O concurrency; CPU-heavy Python bytecode may remain constrained in GIL-enabled CPython.
- Asyncio handles I/O concurrency but does not by itself parallelize CPU-bound work.
- Multiprocessing is a valid alternative with process, IPC, and possible serialization costs. Do not claim it was benchmarked or rejected in this project without evidence.
- Goroutines can run across OS threads and cores; independent work must still be organized to avoid synchronization bottlenecks.
- Kafka partitioning, backpressure, synchronization, and downstream capacity can still limit throughput.
- Go does not directly accelerate model inference or GPU kernels. Apple's Metal does not have CPython's GIL.

These are general technical explanations, not additional experiments performed by Janardhana.

## Relevant use

Use for performance investigation, workload-based language selection, CPU concurrency, and improving a component without rewriting the whole application. This is a Cerebro story; do not restore the previously removed claim to Code Sensei.
