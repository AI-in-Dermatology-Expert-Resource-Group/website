---
title: Skin cancer detection and lesion classification
description: The most studied use of AI in dermatology, from the 2017 Nature paper to tools cleared for clinical use.
order: 1
updated: 2026-11-29
tags: [oncology, imaging, dermoscopy]
---

Telling melanoma and other skin cancers apart from benign lesions is the task most dermatology AI research has focused on. It suits machine learning well: the input is an image, and the label can often be confirmed by histopathology.

## Milestones

- **2017.** Esteva and colleagues trained a deep learning model on roughly 129,000 clinical images and reported performance comparable to board-certified dermatologists on specific classification tasks in a reader study.
- **ISIC challenges.** The International Skin Imaging Collaboration has run yearly public competitions on its dermoscopy archive. These pushed performance up and gave the field shared benchmarks.
- **2020.** Tschandl and colleagues studied **human–AI collaboration**. They found that AI help could improve clinicians' accuracy, especially for less experienced clinicians, but that wrong AI advice could also mislead them.
- **2024.** The US FDA authorized DermaSensor, a handheld device that uses spectroscopy rather than photographs, to help primary care clinicians decide whether to refer suspicious lesions. It was described as the first AI-powered device of its kind for skin cancer evaluation in primary care.

## Where things stand

- Performance on **curated dermoscopy benchmarks** is high.
- Performance often **drops on external data**: different devices, clinics, populations and body sites.
- Results on **darker skin tones and less common cancers** are often weaker or not reported. See [Bias, fairness and skin tone](../../learn/bias-and-skin-tone/).
- **Prospective studies** in real clinical workflows are growing in number but are still fewer than retrospective image studies.

## Open questions

- Who should use these tools: dermatologists, primary care, or patients directly? Each setting has a very different prevalence of cancer, and that changes the predictive value.
- How should a "low risk" output be communicated so that it does not falsely reassure patients?
- How should tools be monitored after deployment as cameras and populations change?

## Key papers

- Esteva A, et al. *Dermatologist-level classification of skin cancer with deep neural networks.* Nature, 2017. [doi:10.1038/nature21056](https://doi.org/10.1038/nature21056)
- Tschandl P, et al. *Human–computer collaboration for skin cancer recognition.* Nature Medicine, 2020. [doi:10.1038/s41591-020-0942-0](https://doi.org/10.1038/s41591-020-0942-0)
