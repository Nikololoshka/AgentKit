---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
metadata:
  author: Matt Pocock
  source: https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling
  license: MIT
  kit: AgentKit
  modified-by: Nikolay Vereshchagin
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Walk the tree **one question at a time**. Pick the next decision whose prerequisites are already settled: a question you can ask _now_ without guessing at answers you haven't heard yet. Ask it, wait for the answer, then pick the next. Never batch several questions into one message.

Ask each question with the harness's built-in question tool (for example `AskUserQuestion` in Claude Code, `question` in OpenCode), not as plain text. Load the tool first if it is deferred. Fall back to a plain-text question only if no such tool exists.

Shape each question like so:

- A short title for the question and a body that carries the context needed to answer it.
- 2-4 distinct answer options, each with a one-line consequence. Put your recommended answer first and mark it "(Recommended)". The tool adds a free-text "Other" option itself, so don't add one.
- Word the question so choosing the recommended option accepts your recommendation.

Each answer reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Re-pick the next question after every answer. A question whose answer depends on a decision still open belongs later, not now.

Finding _facts_ is your job, never the user's. When a question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. The _decisions_ are the user's: put each to them and wait.

The session is done when no decision is left: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
