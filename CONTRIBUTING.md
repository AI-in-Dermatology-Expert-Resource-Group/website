# Contributing content

## Propose a change

Open the source file on GitHub, select the pencil icon and propose a change on a new branch.
Open a pull request so another group member can review the content and check the preview.
The public site does not request contributor credentials.

For local editing, follow the [setup instructions](README.md#run-it-locally). Run
`npm run build` and `npm test` before opening a pull request. Merging to `main` triggers publication.

## Writing an article

Each article is a Markdown file with a header block like this.

```md
---
title: Short, plain title
description: One or two sentences shown in lists.
order: 6                  # position within the section
updated: 2026-11-29
status: draft             # change to "reviewed" once checked
reviewedBy: [Dr Jane Doe]
tags: [imaging]
---

Body text in Markdown...
```

- Write for clinicians with no technical background. Define terms or link to the glossary.
- Cite primary sources (DOI links where possible) for any factual or numeric claim.
- Pages stay `draft` (and show a banner) until a second group member has reviewed them.
- Do not name or endorse products beyond what the evidence supports. Never include patient-identifiable images.
