---
workshopId: "vibe-coding-2026"
id: "git-and-github-with-ai"
title: "Git and GitHub with an AI agent"
type: "further-learning"
summary: "Use copyable prompts to save your work, review changes and share a project on GitHub."
status: "published"
order: 50
updated: "2026-12-10"
version: "1.0.0"
author: "Dee’s Technologies"
---

Git keeps a history of changes in your project folder. GitHub can host a copy so a team can collaborate. Open the folder in your coding agent first. Use these prompts one at a time and review what the agent proposes.

## Check the project folder

```text
Inspect this project folder without changing anything. Tell me whether Git already tracks it, which branch I’m on if applicable, what changes are unsaved in Git, and whether it is linked to a remote repository. Explain each answer in plain language. If Git is missing, guide me through the setup for my device without making changes.
```

Expect a short report about the folder you actually opened.

## Save a working checkpoint

```text
Review the changes in this project. Flag any credentials, personal data or generated files that should stay out of Git. Describe which files belong together and suggest a short commit message. If this is a new project, explain what setting up local history would do. Wait for my approval before saving a checkpoint or changing Git settings.
```

Expect a file list and a suggested checkpoint you can review before the agent records it.

## Review a change before sharing it

```text
Review the difference between my work and the main branch. Summarise what changed and what tests passed or still need to run. If I’m ready for team review, draft a pull request title and description. Ask before creating a branch, pushing changes or opening the pull request.
```

Expect a description your teammate can understand and a clear indication of what still needs checking.

## Publish to the right GitHub repository

```text
Help me publish the approved checkpoint to my GitHub repository. Confirm the owner, repository name, visibility and exact branch with me first. Check the files we plan to share for credentials or private data and flag any unreviewed changes. If authentication is required, tell me how to complete it in the official sign-in flow. Wait for approval before creating a remote repository or uploading anything.
```

Expect to review the destination and visibility before anything leaves your machine. Keep passwords and access tokens out of the chat.

## Recover from a mistake

```text
I expected [what should happen], but observed [what happened]. Inspect the current changes and find the last working checkpoint. Recommend a recovery that preserves any unrelated work. Explain what would change and how I can verify it. Wait for approval before discarding changes, rewriting history or pushing to GitHub.
```

Expect an explanation and a recovery plan you can review first. For independent practice, see [GitHub’s Hello World tutorial](https://docs.github.com/en/get-started/using-github/hello-world).
