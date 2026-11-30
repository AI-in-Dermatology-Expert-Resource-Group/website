# Contributing content

There are three ways to edit the site. You need a GitHub account that has been added to the
`AI-in-Dermatology-Expert-Resource-Group` organization (ask an admin).

## 1. Content editor (no technical knowledge needed)

1. Go to `<site address>/admin/`.
2. Sign in with GitHub. Until the "Sign in with GitHub" button is set up (see below), choose
   **Sign in with token** and paste a GitHub personal access token: GitHub → Settings → Developer settings →
   Fine-grained tokens, with access to this repository and **Contents: Read and write**.
3. Pick a section, then create or edit a page and press **Save**. The change is published automatically
   within a couple of minutes.

## 2. Edit on GitHub

Open any file under `src/content/`, click the pencil icon, edit, and commit. For changes you want someone
to check first, choose **Create a new branch and start a pull request**.

## 3. Locally

Clone the repo, run `npm install` and `npm run dev`, edit, then open a pull request.

## Writing an article

Each article is a Markdown file with a header block:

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

Guidelines:

- Write for clinicians with no technical background. Define terms or link to the glossary.
- Cite primary sources (DOI links where possible) for any factual or numeric claim.
- Pages stay `draft` (and show a banner) until a second group member has reviewed them.
- Do not name or endorse products beyond what the evidence supports. Never include patient-identifiable images.

## Optional: one-click GitHub sign-in for the editor

The editor can show a "Sign in with GitHub" button instead of asking for a token. That needs a small
OAuth helper, for example [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) on a free
Cloudflare Workers account, plus a GitHub OAuth App owned by the organization. Once deployed, set its URL as
`base_url` in `public/admin/config.yml`.
