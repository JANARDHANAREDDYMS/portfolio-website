---
status: draft
audience: public-after-approval
source: owner-provided Crowd Monitoring homography story
---

# Addressing perspective distortion in crowd monitoring

## Situation

The college administration requested a crowd-monitoring solution for events. Detecting people was insufficient for proximity analysis: the same physical separation can appear as different pixel distances at different depths in an angled camera image.

## Contribution

Within the collaborative project, Janardhana implemented automated homography to transform relevant image positions into a ground-plane representation. He also fine-tuned a human-focused detector, addressing detection and spatial interpretation as separate problems. The system combined tracking, influence regions, heatmaps, and visual violation highlighting. It was tested at actual college events.

## Outcome and limits

Owner reports approximately 90% mAP@0.5 for detection and a 30% improvement in distance accuracy, but the latter's baseline, metric, and measurement procedure are unspecified. Do not imply the metric proves scale recovery, calibration-free operation in arbitrary scenes, or guaranteed robustness to camera movement. The exact automated correspondence/geometry method is not supplied.

## Lesson and relevance

Use for applied computer vision, geometric reasoning, research collaboration, and selecting techniques for distinct parts of a problem. A better detector alone does not resolve perspective geometry. Do not invent a debugging sequence, named algorithm, implementation details, or observed staff outcomes.
