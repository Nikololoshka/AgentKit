---
name: init-project
description: Initialize the current repo for agent work - AGENTS.md, CLAUDE.md, permissions, formatters, quality gates for Claude Code and OpenCode.
disable-model-invocation: true
metadata:
  author: Nikolay Vereshchagin
  kit: AgentKit
---

Bootstrap the current repo for agent work. Analyze, propose, get approval, then write. Every write is a **merge** into what exists.

Load the `writing-for-agents` skill before drafting `AGENTS.md` or `CLAUDE.md`. Before writing permissions or formatter config, read [`HARNESS-CONFIG.md`](reference/HARNESS-CONFIG.md) for the file shapes of each harness. Before choosing formatters or quality gates, read [`QUALITY-GATES.md`](reference/QUALITY-GATES.md) and the file for each language found in step 1:

- TypeScript, JavaScript: [`gates-typescript.md`](reference/gates-typescript.md)
- Python: [`gates-python.md`](reference/gates-python.md)
- Go: [`gates-go.md`](reference/gates-go.md)
- Rust: [`gates-rust.md`](reference/gates-rust.md)
- Kotlin, Android: [`gates-kotlin-android.md`](reference/gates-kotlin-android.md)

Another language: keep its existing tools and add none from memory.

## 1. Analyze

Read the repo until every item below is answered from evidence (manifest, lockfile, CI config, existing docs), or marked unknown:

- Stack: language, framework, package manager, monorepo layout.
- Commands: build, test (including one test), lint, format, typecheck. Manifest scripts and CI config outrank defaults.
- The unwritten: conventions that differ from the stack default, gotchas, required env setup, generated files, areas off-limits to edits.
- Existing agent files: `AGENTS.md`, `CLAUDE.md`, `.claude/`, `opencode.json(c)`, `.opencode/`, `.cursor/`, `.github/copilot-instructions.md`. Their content is input: fold it in.
- Existing formatter, linter, type-checker, hook and CI config: the gates already in place.

## 2. Detect the harness

Configure the harnesses the repo shows evidence of:

- Claude Code: `.claude/`, `CLAUDE.md`.
- OpenCode: `opencode.json(c)`, `.opencode/`.
- Neither: ask which. Both is the recommended answer, since they share `AGENTS.md`.

User-level config is out of scope. Secrets (tokens, keys, `env` values) stay unread and unprinted.

## 3. Propose

Present one plan naming every file to create or change, with the permission allow/ask/deny lists, the formatter, and the quality gates spelled out. List each gate as tool, job, files it touches, and the limit that matters here, and name what you leave out and why.

Then settle every addition **one question at a time** through the harness question tool: ask, wait for the answer, pick the next. Each question names one addition, says what it does, and carries a recommended answer; nothing is written unasked. Additions to ask about, in this order:

1. Harnesses to configure, when step 2 found neither.
2. Each default `AGENTS.md` rule.
3. Each permission change: a deny rule, an ask rule, an allow rule beyond the project's own scripts.
4. The formatter and its auto-format hook, when none exists.
5. Each quality gate, each hook tier, and the CI job. A gate that replaces a tool the project uses, or fails on existing code (needs a baseline), says so in its question.
6. Git visibility of each file the plan creates (not files it edits): track it (recommended for shared config), list it in `.gitignore` (hidden for everyone), or list it in `.git/info/exclude` (hidden on this machine only, nothing committed).
7. Any command whose safety is unclear.

Done when every addition has an answer and the user approves the resulting plan. An addition answered no is dropped from the plan.

## 4. Write

### `AGENTS.md`

The source of truth for both harnesses. It caches what the agent cannot find by looking: the unwritten items from step 1, the reasons behind choices, hard rules ("commit only when asked"). Add a one-line project description and layout pointers worth having. Include a command only when the manifest does not make it obvious. Edit an existing file in place.

Open the file's rules with these behavior defaults, verbatim. List them in the plan so the user can drop any; skip one the file already says:

```markdown
- Choose the simplest implementation that fully meets the current requirements.
- Prefer established, well-maintained libraries over custom implementations.
- Fix the cause, not the symptom.
- Suggest best practices, even if they may require refactoring.
- Prefer retrieval over pre-training.
- Keep changes focused on the requested task.
- Make behavior-changing assumptions explicit.
- Report what you verified and what you could not verify.
```

Translate them only when the user asks. Project rules follow, and the file stays short.

### `CLAUDE.md`

The single line `@AGENTS.md`, then Claude-only notes if any exist. Existing real content: move the shared parts into `AGENTS.md`, leave the import.

### Permissions

Least privilege, project scope, committed:

- Allow: the project's test, lint, build, typecheck, format scripts; `git status`, `git diff`, `git log`.
- Ask: anything that changes shared state (`git commit`, `git push`, installs, migrations).
- Deny: destructive or secret-reading commands (`rm -rf`, force push, `.env*`, key files).

Claude Code: `.claude/settings.json`. OpenCode: `opencode.json` `permission`. Personal rules: `.claude/settings.local.json`, gitignored.

### Formatters

Reuse the project's formatter. With none, and the user agreeing, add the one the language's gates file names, with a minimal config that matches existing style. Wire it so agent edits format automatically: a `PostToolUse` hook on `Edit|Write` for Claude Code, the `formatter` section for OpenCode. Ensure the manifest has a format script.

### Quality gates

Wire the approved gates by `QUALITY-GATES.md`: one aggregate `check` command, three tiers, CI running that same command. Existing code gets a baseline per the same file. Add to `AGENTS.md` the check command and the rules a gate backs.

### Housekeeping

Ensure `.gitignore` lists `.claude/settings.local.json`. Apply each git-visibility answer: append the path to `.gitignore` or `.git/info/exclude` when absent. Ignoring takes effect only for untracked paths, so a path already tracked stays visible until the user runs `git rm --cached`: name it in the report. Touch only files named in the plan.

## 5. Verify

Done when all hold:

- Every JSON file written parses.
- Every command named in `AGENTS.md` and the permission lists exists in the manifest or on the PATH.
- The format command and the test command each ran once on a changed file, when cheap and safe.
- Each gate passes on the clean tree and was seen failing on one scratch violation, then reverted; gates that could not run are named in the report.
- The report lists what was created, what was merged, and what the user does by hand (install the formatter, restart the harness to reload config).

Leave changes uncommitted.
