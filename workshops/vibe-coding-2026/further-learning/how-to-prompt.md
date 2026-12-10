---
workshopId: "vibe-coding-2026"
id: "how-to-prompt"
title: "How to prompt"
type: "further-learning"
summary: "Write a clear first prompt, assess the response and ask for a useful revision."
status: "published"
order: 40
updated: "2026-12-10"
version: "1.0.0"
author: "Dee’s Technologies"
---

A useful prompt gives the AI enough information to take one step. Say who the work is for, what you want, what is out of scope and how you’ll check the result.

## Make the task specific

“Build me an expense app” leaves the AI to guess the users, features and definition of done. A smaller request gives you a result you can review.

```text
I’m building a workshop demo for a student who wants to track today’s spending. Propose one screen where they can enter a description and a positive amount, then see the total. Use sample data and leave out accounts and bank connections. Give me one success check and one invalid-input check. If a missing detail changes the plan, ask me before writing code.
```

## Review and refine the answer

Check the proposed screen against the user’s goal. If the response adds charts or a monthly budget, ask the AI to remove those features and return to entering one expense and seeing the total. When you’re ready to implement, ask the coding agent to run the agreed checks and report what it actually observed.

If you’re starting with a blank chat, follow [Set up your project](../project-setup/). When you begin a new session, use the [prompt library context checklist](../comprehensive-prompt-library/#start-with-no-project-context) to bring the agent up to date.

## Further reading

- [OpenAI’s prompting guide for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) covers clear instructions and iterative refinement.
- [Anthropic’s prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) covers success criteria, examples and guided practice.
