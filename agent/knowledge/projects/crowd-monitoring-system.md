---
status: draft
audience: public-after-approval
primary_source: owner-provided Crowd Monitoring consolidated account and corrections
secondary_source: src/data/projects.js project card fields
excluded_source: detail-page writeups
---

# Crowd Monitoring System

## Source policy

Owner clarifications and corrections below take precedence over historical card claims. Source text describing recovered conversations, résumé inspection, and paper searches is supplied material, not evidence that Hobbes performed those actions. No older detail-page narratives were imported or publication independently verified. Card bullets below must not override unresolved publication identity, metric definitions, or alert-delivery limitations.

## Card summary

Developed a deep learning system for crowd monitoring at college events by fine-tuning YOLOPosev8 on biased datasets, achieving 90% mAP@0.5 for human detection.

## Card-reported contributions and results

- Fine-tuned a YOLOPose v8 object detection model on a custom annotated crowd dataset with human bias, achieving 92.1% accuracy for person detection and keypoint localization in dense, occluded outdoor scenes.
- Built an automated homography pipeline using OpenCV and the pinhole camera model to transform 2D pixel coordinates from YOLOPose keypoint outputs into real-world spatial coordinates, enabling accurate distance estimation and color-coded crowd density mapping.
- Integrated real-time density alerts for public safety authorities, generating color-coded crowd distribution maps and triggering threshold-based notifications during live events.
- Published findings as an IEEE paper at NMITCON 2024 (DOI: 10.1109/NMITCON62075.2024.10698968), with the system providing real-time situational awareness and density alerts validated across college events.

## Technologies listed on the card

PyTorch, OpenCV, YOLOPose, Homography, DeepSORT

## References

- Repository: https://github.com/JANARDHANAREDDYMS/yoloposemodel
- Publication (canonical source from portfolio DOI): https://ieeexplore.ieee.org/document/10698968
- DOI: https://doi.org/10.1109/NMITCON62075.2024.10698968
- Author-uploaded paper used to verify title, first author, and venue: https://www.researchgate.net/publication/384654765_Crowd_Control_and_Monitoring_using_Deep_Learning
- Portfolio: /projects/crowd-monitoring-system
- Architecture reference: /projects/crowd-monitoring-system/architecture.png
- Local architecture asset: missing; do not describe unseen architecture.

Repository contents have not been reviewed for this draft. Local Markdown links and asset references must be resolved by the application; the model cannot open them on its own.

## Owner context and limits

### Motivation, context, and ownership

Collaborative undergraduate project at Bangalore Institute of Technology, described as running during 2023–2024. The owner says the college principal asked Computer Science and Information Science students to address event staff's difficulty monitoring crowds during post-COVID distancing requirements. Staff assistance, crowd density, and proximity monitoring were the purpose; do not assert independently verified legal requirements, fines, or avoided penalties.

Janardhana's primary contributions were automated homography, detector fine-tuning, researching human-focused datasets, pipeline integration, and experimental evaluation. He is first author of the conference paper identified below. Do not claim sole ownership of the entire project. LiDAR was considered but was not implemented in the final system, as confirmed by the owner.

### Model and data

The project initially explored YOLOv4 and later used YOLOv8n-Pose. Fine-tuning started from pretrained weights rather than training from scratch. Human-focused data was chosen for crowded scenes, occlusion, overlapping people, posture variation, and scale differences. “Biased” here means task-focused dataset selection, not a claim of demographic fairness or unfairness.

Owner confirms approximately 7,000 images in a human-pose dataset, split 70% training, 20% testing, and 10% validation. He fine-tuned only the detection/pose heads of the pretrained model and froze the backbone. Exact dataset identity, annotation details, split construction/leakage controls, epochs, learning rate, batch size, and augmentations remain unspecified. Pose landmarks can support ground-plane positioning, but the exact landmark-selection algorithm is not supplied.

### Architecture described by the owner

Video → detection → tracking → ground-plane homography → circles of influence and overlap/proximity analysis → density/risk heatmaps → visual violation highlighting/alerts. Earlier system descriptions include DeepSORT and inverse homography for projecting risk maps back onto camera footage. This is a textual reconstruction, not a recovered original diagram or proof every stage existed in every version.

Tracking IDs represent continuity across frames, not real-world identity or facial recognition. Do not claim deployed contact tracing, permanent surveillance operations, automated interventions, or delivery of notifications to staff without confirmation.

### Automated homography

Janardhana reports implementing an automated perspective-to-ground-plane transformation to reduce reliance on manual calibration and support changing camera perspectives. The exact method for finding correspondences or inferring geometry remains unknown. Do not substitute generic feature matching, known-person-height assumptions, camera calibration steps, or arbitrary scale references for his implementation.

A planar homography maps between two-dimensional planes; it does not reconstruct arbitrary 3D positions. Physical distances require an established metric scale, and pose landmarks alone do not establish that scale. The method for obtaining and validating scale is not supplied. Treat camera-drift robustness as an objective unless measured evidence is provided.

### Reported metrics and scope

| Metric | Allowed interpretation |
| --- | --- |
| Approximately 90% mAP@0.5 | Preferred reported human-detection metric; dataset split proportions confirmed, exact evaluation procedure unspecified |
| 92.1% accuracy | Definition unknown; withhold from public performance answers |
| 30% distance-accuracy improvement | Owner-supplied reported result; baseline, error metric, ground truth, and protocol unknown |
| 98% violation detection | Earlier-stage claim with undefined metric; withhold until clarified |
| 40–55ms/frame | Representative experiment: 384×640, approximately 10–18 people/frame, 223 frames; hardware and timing boundaries unspecified |
| Approximately 18–25 FPS | Reciprocal estimate from frame processing time, not separately measured end-to-end throughput |

These figures may concern different model versions and configurations. Do not combine them into a single final-system benchmark or imply consistent performance across cameras or events.

### Event testing

Owner confirms tests at several actual college events and describes the system as performing well. Intended users were event organizers and monitoring staff. No quantified event-level performance, permanent institutional deployment, regulatory certification, or confirmed automated notification delivery was supplied.

### Research identity and correction

Publication: “Crowd Control and Monitoring using Deep Learning,” 2024 Second International Conference on Networks, Multimedia and Information Technology (NMITCON), DOI 10.1109/NMITCON62075.2024.10698968. Janardhana Reddy M S is listed as first author. The author-uploaded paper confirms the title, author order, conference, and IEEE publication information. The canonical IEEE landing page presented a bot-verification screen during checking; retain it as the primary publication link. This is an IEEE conference paper, not an IEEE journal article.

Owner-requested response behavior: when introducing or substantively explaining this project, mention first authorship and link the publication. Suggested wording: “Janardhana is the first author of the project's IEEE conference paper, published at NMITCON 2024.” Avoid repeating this in every short follow-up. Never call it a journal publication.

Do NOT attribute “A Real-Time Crowd Monitoring and Management System for Social Distance Classification and Healthcare Using Deep Learning” to Janardhana. The supplied correction identifies it as a 2022 reference paper by other authors. Do not infer publication from manuscript formatting, PDF Express activity, or a paper ID.

Owner confirms receiving the best paper presentation award at IEEE NMITCON 2024 for this project. This is owner-confirmed recognition, not independently verified from an award record. Do not rename it best paper, claim an ICML award, infer sole receipt rather than team recognition, or add national/international ranking claims.

### Stories

[Addressing perspective distortion](../stories/crowd-monitoring-homography.md): combining learned detection with geometric processing and testing at real events.

The pasted background also suggests an ownership/negative-feedback story involving a professor. No complete incident, responsibilities, or sequence was supplied; do not tell it as established fact or infer that Cerebro was a direct response to that feedback.

### Resolved dictation clarifications

The owner clarified that LiDAR was not implemented in the final system and there is no medical-imaging component. Earlier dictated wording must not override these corrections.

The award venue is IEEE NMITCON 2024; the earlier “ICML” reference was corrected by the owner.

A conceptual architecture draft is in ../diagrams/crowd-monitoring.md. It is a reconstruction from supplied facts, not the original diagram or a verified implementation schematic.

## Review status

Core role, collaborative context, and college event testing are owner-provided. Publication title, first authorship, and conference identity are now supported by the author-uploaded paper. Geometry implementation/scale, dataset methodology, and benchmark conditions remain open. The original architecture image is still missing. All content remains draft and is not connected to the live assistant.
