---
title: How to judge an AI model
description: Sensitivity, specificity, AUROC, predictive values and calibration, and the questions to ask of any study.
order: 3
updated: 2026-11-29
tags: [fundamentals, evidence]
---

Most AI papers report the same handful of numbers. They are familiar from diagnostic testing, but they are easy to misread.

## Sensitivity and specificity

- **Sensitivity**: of the lesions that really are cancer, how many did the model flag?
- **Specificity**: of the lesions that really are benign, how many did the model clear?

These depend on the **threshold**. Lower the threshold and sensitivity rises while specificity falls. A paper that reports only one pair of numbers has chosen a threshold, so check whether it was chosen in advance or tuned on the test data.

## AUROC

The **area under the ROC curve** summarises performance across *every* threshold. 0.5 is a coin toss and 1.0 is perfect. It is useful for comparing models, but:

- It says nothing about performance at the threshold you would actually use.
- A high AUROC can hide poor performance in a subgroup, such as darker skin tones or a rare diagnosis.

## Predictive values and prevalence

**Positive predictive value (PPV)** is the share of flagged cases that are truly positive. It depends heavily on how common the disease is in the group being tested.

A model that looks excellent in a specialist melanoma clinic, where many lesions are malignant, will produce many more false positives in a primary care or consumer setting, where few are. The model has not changed. The population has.

## Calibration

If a model says "80% probability of melanoma", is it right about 80% of the time across such cases? That is **calibration**. A model can rank cases well (high AUROC) and still be badly calibrated, which matters if clinicians or patients read the score as a real probability.

## Reader studies

Many dermatology papers compare a model with dermatologists on a fixed set of images. These are useful, but they are not clinical practice: readers see a single image, often without history, palpation or the rest of the patient. Studies of **clinicians working with AI**, and prospective studies in real settings, tell you more.

## Questions to ask of any study

1. Where did the images come from, and do those patients look like mine?
2. What was the ground truth: histopathology, expert consensus, or follow-up?
3. Was there external validation?
4. Are results reported by skin tone, age, sex and body site?
5. What threshold was used, and how was it chosen?
6. Was the tool tested prospectively, in the setting where it would be used?

The [CLEAR Derm checklist](https://doi.org/10.1001/jamadermatol.2021.4915) turns these into a structured list for image-based dermatology AI.
