---
title: Bias, fairness and skin tone
description: Why dermatology AI can perform unevenly across skin tones, and what good practice looks like.
order: 4
updated: 2026-11-29
tags: [fundamentals, equity]
---

Dermatology is a visual specialty, and the same condition can look different on different skin. That makes the make-up of training data especially important.

## Where the problem comes from

- **Who is in the datasets.** Many widely used public image sets come mostly from lighter-skinned populations, and many do not record skin tone at all.
- **Textbooks and atlases.** Medical images have historically underrepresented darker skin, and some of that material ends up in training data.
- **Labels.** If clinicians are less accurate on a group, labels for that group are noisier, and the model learns from those labels.

## What the evidence shows

Researchers have built datasets designed to measure this. The **Fitzpatrick 17k** dataset labelled clinical images by Fitzpatrick skin type and showed that models trained on one range of skin types did worse on others. The **Diverse Dermatology Images (DDI)** dataset, built from biopsy-confirmed cases across skin tones, found that several published models performed noticeably worse on darker skin and on uncommon diseases than their original papers suggested. Links to both are on the [Resources](../../resources/) page.

## Limits of the Fitzpatrick scale

Fitzpatrick skin type describes how skin responds to sun. It was never designed as a measure of skin colour or ethnicity, and it fits darker skin tones less well. AI papers often use it anyway because nothing better is standard yet. Alternatives such as the Monk Skin Tone scale and colorimetry-based measures are being explored.

## What good practice looks like

- Report how many images there were **for each skin tone**, and report performance for each group, not just overall.
- Test on datasets built to be diverse, not only on the developer's own data.
- Describe how skin tone was labelled and by whom.
- Include patients and clinicians from underrepresented groups when designing and testing tools.

> **Takeaway:** "Overall accuracy" is not enough. Ask for results broken down by skin tone.
