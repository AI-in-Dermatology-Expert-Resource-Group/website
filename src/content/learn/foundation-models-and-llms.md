---
title: Foundation models and large language models
description: What the newer generation of general-purpose models is, and how it differs from single-task classifiers.
order: 5
updated: 2026-11-29
tags: [fundamentals, llm]
---

## From single-task models to foundation models

Early dermatology AI models each did one thing, such as sorting dermoscopic images into seven diagnoses. Each needed a large labelled dataset for that exact task.

**Foundation models** are trained first on very large, mostly unlabelled data. That might be huge collections of images, text, or both. They are then adapted to specific tasks with much less labelled data. The same base model might be adapted to classify lesions, find similar cases, or describe an image in words.

## Large language models

**Large language models (LLMs)** are foundation models trained on text. They generate fluent answers by predicting what text should come next. **Multimodal** models can also take images as input, so a user can upload a photo and ask a question about it.

These tools are good at drafting, summarising, explaining and reformatting text. They also have well-known failure modes:

- **Hallucination**: confident statements, or citations, that are simply wrong.
- **Sensitivity to wording**: small changes in how a question is asked can change the answer.
- **Out-of-date knowledge**: unless connected to current sources, a model knows only what was in its training data.
- **Privacy**: entering patient details into a consumer tool may break privacy rules. Use only tools your institution has approved for patient data.

## What this means for dermatology

Foundation models may make it cheaper to build tools for rarer conditions and to adapt tools to new settings. But the same evaluation questions apply: what was it tested on, for whom, and in what setting? A general-purpose chatbot answering a skin question has usually **not** been validated as a diagnostic device.

See [Language models in dermatology practice](../../applications/language-models-in-practice/) for current uses.
