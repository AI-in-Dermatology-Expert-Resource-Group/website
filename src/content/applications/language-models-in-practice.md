---
title: Language models in dermatology practice
description: Documentation, patient education and decision support with LLMs, and how to use them safely.
order: 4
updated: 2026-11-29
tags: [llm, workflow, education]
---

Large language models (LLMs) are already used informally by many clinicians. Their uses in dermatology fall into a few groups.

## Common uses

- **Documentation**: drafting clinic letters, summarising notes, or ambient "scribe" tools that turn a recorded visit into a draft note.
- **Patient education**: rewriting instructions in plain language, or at a set reading level, or in another language.
- **Administrative work**: drafting prior authorisation letters and appeals.
- **Learning and reference**: explaining concepts, generating study questions, summarising papers.
- **Decision support (experimental)**: suggesting a differential diagnosis from a description or image. This is the area that most needs caution.

## Known risks

- **Hallucinated facts and references.** Always check doses, guidelines and citations against a primary source.
- **Confident but wrong image reading.** General-purpose multimodal models have not been validated as diagnostic devices for skin images.
- **Bias.** Models can reflect biases in their training text, such as how conditions are described on different skin tones.
- **Privacy.** Use only tools approved by your institution for protected health information.

## Practical guidance

1. Treat output as a **draft from a fast but unreliable assistant**. You stay responsible for what goes in the record or to the patient.
2. Give context and ask for the reasoning, so it is easier to spot errors.
3. Prefer tools that cite current sources you can check.
4. Follow your institution's policies on AI use and disclosure to patients.

See [Foundation models and large language models](../../learn/foundation-models-and-llms/) for how these models work.
