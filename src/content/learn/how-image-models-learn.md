---
title: How image models learn
description: Training, validation and test sets, and the ways models can quietly learn the wrong thing.
order: 2
updated: 2026-11-29
tags: [fundamentals, imaging]
---

## Training in one paragraph

A model starts with random internal settings (called *weights*). It is shown a training image, makes a guess, and the guess is compared with the true label. The weights are then nudged so that next time the guess is slightly less wrong. This is repeated millions of times over the whole training set. Nothing in this process tells the model *which* visual features matter. It uses whatever helps it get the labels right.

## Three separate piles of data

Good studies split their data into three groups that never overlap:

1. **Training set**: what the model learns from.
2. **Validation set**: used during development to pick settings and decide when to stop training.
3. **Test set**: locked away until the end and used once to report performance.

A further and more convincing step is **external validation**: testing on data from a different hospital, country, population or camera. Performance often drops when a model meets external data. This is one of the most important things to look for in a paper.

It also matters that the split is done **by patient**, not by image. If photos of the same lesion end up in both training and test sets, results will look better than they really are.

## Shortcut learning

Because a model uses whatever predicts the label, it can learn shortcuts that have nothing to do with disease. Documented examples in dermatology imaging include:

- **Surgical skin markings.** Purple ink near lesions that were later excised became a signal for "malignant".
- **Rulers and scale bars.** These appeared more often in images of lesions that were being worried about.
- **Image source.** Different clinics, devices or lighting can correlate with the diagnosis mix.

A shortcut can produce excellent test scores, as long as the test set has the same quirks, and then fail in clinic.

## Why skin tone matters here

If darker skin tones are rare in the training set, the model has few examples of how a condition looks on darker skin, such as how erythema appears or how a melanoma presents. This is a data problem first, and it is covered in more depth in [Bias, fairness and skin tone](../bias-and-skin-tone/).

> **Takeaway:** Ask how the data was split, whether there was external validation, and what the model might be using as a shortcut.
