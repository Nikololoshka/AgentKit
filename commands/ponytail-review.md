---
description: Review a change with the ponytail-review skill (report only, no code edits)
argument-hint: "[branch | PR link | files]"
---

Read `${CLAUDE_PLUGIN_ROOT}/skills/ponytail-review/SKILL.md` and follow it for this request. Do not edit any code.

Review target: $ARGUMENTS

If no target is given, use the skill's default (uncommitted changes, else the last commit).
