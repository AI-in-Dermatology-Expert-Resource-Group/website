---
title: What AI and machine learning actually are
description: The difference between AI, machine learning and deep learning, and why it matters for clinicians.
order: 1
updated: 2026-11-29
tags: [fundamentals]
---

"Artificial intelligence" is an umbrella term for computer systems that do tasks we usually think need human judgement. Almost every AI tool you will meet in dermatology today is a specific kind of AI: **machine learning**.

## Rules versus examples

Older software followed rules a person wrote by hand: *if a lesion is asymmetric and larger than 6 mm, flag it.* Machine learning works the other way round. You give the system many examples, such as thousands of images each labelled "melanoma" or "benign naevus", and it works out its own internal rules for telling them apart.

That difference has two consequences worth remembering:

- **A model is only as good as its examples.** If the training images are mostly lighter skin, or mostly from one camera, the model's "rules" reflect that.
- **The rules are not written down anywhere.** You usually cannot ask a model *why* it made a call in the way you could ask a colleague.

## Deep learning

**Deep learning** is machine learning that uses *neural networks* with many layers. Each layer turns its input into a slightly more abstract description. For an image, early layers pick up edges and colours, middle layers pick up textures and shapes, and later layers respond to whole patterns, such as a pigment network.

Deep learning is what made modern image AI work. Since about 2015 it has matched or beaten older methods on most image tasks, including dermoscopy and clinical photographs.

## The three common types of learning

| Type | What the model is given | Dermatology example |
| --- | --- | --- |
| Supervised | Inputs with correct labels | Images labelled with the biopsy diagnosis |
| Unsupervised / self-supervised | Inputs without labels | Millions of unlabelled skin images used to learn general visual features |
| Reinforcement | Feedback on actions over time | Rare in dermatology so far |

Most published dermatology models are **supervised**. Newer *foundation models* (see a later page) lean heavily on **self-supervised** learning first, then a smaller labelled set.

## What a model actually outputs

A classifier usually outputs a **score** for each possible label, often shown as a probability. A *threshold* turns that score into a decision ("refer" or "don't refer"). Where the threshold is set changes how many cancers are caught and how many benign lesions get referred. That trade-off is covered in [How to judge an AI model](../evaluating-models/).

> **Takeaway:** When you see an AI claim, ask: *What examples did it learn from, and what exactly does it output?*
