---
title: Dermatopathology and digital slides
description: How AI is being applied to whole-slide images of skin biopsies.
order: 3
updated: 2026-11-29
tags: [pathology, imaging]
---

Glass slides can be scanned into **whole-slide images**. These are very large digital files that let pathologists, and models, examine tissue on screen. This opens the door to AI support in dermatopathology.

## What AI is being studied for

- **Classification**: for example, separating melanocytic lesions or recognising common entities such as basal cell carcinoma.
- **Workflow support**: putting likely-malignant cases first in the queue, or flagging slides that may need extra stains.
- **Measurement**: counting mitoses, measuring depth, or estimating margins more consistently than by eye.
- **Prediction**: early research on predicting prognosis or molecular features from tissue appearance.

## Particular challenges

- **Variation between labs.** Staining, tissue processing and scanners differ between labs, and models can be very sensitive to these differences.
- **Hard ground truth.** For difficult melanocytic lesions, expert pathologists themselves often disagree, so the "correct" label is uncertain.
- **Size of the images.** Whole-slide images are huge, so models usually work on small tiles and then combine the results. That adds design choices that affect performance.

## Where things stand

Digital pathology is spreading, and AI tools for some tasks have regulatory clearance in general pathology. Dermatopathology-specific tools are mostly at the research or early deployment stage. As elsewhere, look for external validation across labs and scanners.
