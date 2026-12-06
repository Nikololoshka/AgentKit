# AgentKit

Personal dev kit for Claude Code and OpenCode: explicitly invoked skills plus slash commands.

## Layout

- `skills/<name>/SKILL.md`: one skill per folder. Frontmatter needs `name` and `description`. The `description` may be a folded `>` block.
- `commands/<name>.md`: slash commands, shared by Claude Code and OpenCode. Refer to skills by name ("Load the `x` skill"). Never use `${CLAUDE_PLUGIN_ROOT}` or other tool-specific paths or variables.

### OpenCode section
- `src/main/index.js`: OpenCode plugin. It registers every folder in `skills/` with `autoinvoke: false`. It does not load `commands/`.
- `src/test/index.test.js`: tests for the plugin. The expected skill list is hard-coded, so update it when adding or removing a skill.

### Claude code section
- `.claude-plugin/`: Claude Code plugin and marketplace manifests.

## Commands

- Test: `npm test` (Node >= 22, ESM, no dependencies).

## Conventions

- Skills are invoked explicitly. Installing the kit must never change behavior on its own, so keep `autoinvoke: false`.
- Adding a skill: create `skills/<name>/SKILL.md`, add a `commands/<name>.md` if it needs a slash command, add a row to the README table, and update the test.
- Keep `package.json` `files` in sync with the top-level folders that ship.
- Do not commit or push unless asked.
