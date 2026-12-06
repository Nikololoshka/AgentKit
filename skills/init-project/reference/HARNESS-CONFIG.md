# Harness config reference

Snippets for `init-project`. Adapt commands to the project; these are shapes, not defaults to paste. Verify against current harness docs if a key looks unfamiliar.

## Claude Code

Files:

- `CLAUDE.md`: project instructions. Use `@AGENTS.md` to import.
- `.claude/settings.json`: shared, committed.
- `.claude/settings.local.json`: personal, gitignored.
- `~/.claude/settings.json`: user level, do not edit.

`.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "Bash(npm test:*)",
      "Bash(npm run lint:*)",
      "Bash(npm run format:*)",
      "Bash(git status:*)",
      "Bash(git diff:*)",
      "Bash(git log:*)"
    ],
    "ask": [
      "Bash(git commit:*)",
      "Bash(git push:*)",
      "Bash(npm install:*)"
    ],
    "deny": [
      "Bash(rm -rf:*)",
      "Bash(git push --force:*)",
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "jq -r .tool_input.file_path | xargs npx prettier --write" }
        ]
      }
    ]
  }
}
```

Hook input arrives as JSON on stdin; the edited path is `tool_input.file_path`. Read it from stdin, as above. When `jq` is unavailable, use a small script that parses the JSON.

## OpenCode

Files:

- `AGENTS.md`: read natively.
- `opencode.json` or `opencode.jsonc`: project config.
- `.opencode/`: project skills, commands, plugins.

`opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "permission": {
    "bash": {
      "*": "ask",
      "npm test*": "allow",
      "npm run lint*": "allow",
      "git status*": "allow",
      "git diff*": "allow",
      "git log*": "allow",
      "git push*": "ask",
      "rm -rf*": "deny"
    },
    "edit": "allow",
    "webfetch": "ask"
  },
  "formatter": {
    "prettier": {
      "command": ["npx", "prettier", "--write", "$FILE"],
      "extensions": [".js", ".ts", ".json", ".md"]
    }
  }
}
```

Later matching bash rules win, so put the catch-all `"*"` first. OpenCode ships built-in formatters that activate when their tool is detected; only add a `formatter` entry to override or add one.

## Formatter config

The formatter itself comes from the language's `gates-*.md`. Keep its config minimal and match existing style so the first run does not reformat the whole repo.
