---
status: draft
audience: owner-review
source: owner-described pipeline
---

# Crowd Monitoring — conceptual architecture

This is a new reconstruction for review, not the original architecture diagram. It is not connected to the portfolio or live agent. LiDAR is excluded because the owner confirms it was not implemented. There is no medical-imaging component. Specific homography automation and metric-scale recovery are not represented as established algorithms.

```mermaid
flowchart TD
  D[Human-pose dataset: approximately 7,000 images] --> S[70% training / 20% testing / 10% validation]
  S --> T[Fine-tune detection and pose heads; frozen backbone]
  T --> M[Detector and pose model]
  V[Video feed] --> M
  M --> K[Tracking across frames: DeepSORT]
  K --> H[Ground-plane transformation: automated homography]
  H --> P[Proximity analysis: circles of influence and overlap]
  H --> C[Crowd density and risk heatmaps]
  P --> O[Visual violation highlighting]
  C --> I[Inverse homography overlay]
  I --> O
  O --> U[Monitoring display for event staff]
```

Training split and trainable layers are owner-confirmed. Hardware and calibration method remain unspecified. Test and validation data are held for evaluation rather than training updates; the training-side nodes summarize the workflow and do not imply all splits are used to update weights. Notifications beyond the display are not asserted. Tracking and geometric stages show conceptual flow rather than exact service or code boundaries.
