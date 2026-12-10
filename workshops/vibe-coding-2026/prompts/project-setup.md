---
workshopId: "vibe-coding-2026"
id: "project-setup"
title: "Set up your project"
type: "prompt"
summary: "Choose a starter, write your first project brief and give your coding agent what it needs to begin."
status: "published"
order: 5
updated: "2026-12-10"
version: "1.0.0"
author: "Dee’s Technologies"
---

You can start with an idea and a blank AI chat. By the end of this walkthrough, you’ll have a starter folder that runs locally and a short specification your coding agent can read.

## Choose one thing your app should do

Pick a [demonstration project](../../#projects) or bring your own idea. Write down who will use the app, what they need to do and what you want to show in the workshop. For SmartSpend, a first journey could be “A student adds one sample expense and sees their total for today.”

## Download and open a starter

Choose the [standalone starter](../standalone-web-app-starter/) if one person can use the app in one browser. Choose the [full-stack starter](../full-stack-web-app-starter/) if the app needs server logic or data shared across devices.

Download and extract the ZIP. Open the extracted folder that contains `package.json` and `AGENTS.md` in your editor. Open a terminal in that folder and follow its `README.md` to install dependencies and run the app. The full-stack README also explains how to apply the local database migrations. You can do this without a Cloudflare account. See the [participant quickstart](https://github.com/dees-tech/dees-tech-app-starters/blob/v0.1.0/docs/delivery/quickstart.md) if you need help choosing or installing a starter.

## Draft your project specification

Open a new conversation in your AI chat tool. Replace the bracketed text in this prompt. If you picked a demonstration project, paste its brief into the same chat for context.

```text
I’m building [project name] for [one specific user]. They need to [one thing they should be able to do]. I have [time available]. My starter is [standalone or full-stack, if chosen].

Ask me up to three questions if an answer would change the first version. Help me write a short project specification in Markdown. Include the problem, the first user journey, up to three requirements, what we are leaving out, and a check I can run to prove the journey works. Flag assumptions for me to review. Use sample data and do not write code yet.
```

Review the draft and correct any assumptions with your team. Put the agreed text in `docs/product-specification.md` inside your starter. Put the observable checks in `docs/acceptance-criteria.md`. Both files already exist in the starter. Leave any credentials and private data out of these files and the AI chat.

## Open the same folder in your coding agent

Start the coding agent with the extracted starter folder as its workspace. Ask it to read the files you just updated. If your tool cannot read files, paste the relevant text into the conversation and have it confirm what it received.

```text
Read AGENTS.md, README.md, docs/product-specification.md and docs/acceptance-criteria.md in this project folder. Tell me which files you could read. In plain language, repeat the first user journey and what counts as done. Propose one small implementation step and how we will check it. List any questions that would change the plan. Wait for my approval before changing files.
```

Once you agree on the first step, use [BUILD Quick Start prompts](../prompt-library/) during the workshop or choose the relevant prompt in the [comprehensive BUILD prompt library](../comprehensive-prompt-library/).
