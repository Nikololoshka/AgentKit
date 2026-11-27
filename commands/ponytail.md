---
description: Apply the ponytail skill (lazy senior dev mode) to a task
argument-hint: "[lite|full|ultra|off] <task>"
---

Read `${CLAUDE_PLUGIN_ROOT}/skills/ponytail/SKILL.md` and follow it for this request.

Arguments: $ARGUMENTS

If the arguments start with `lite`, `full`, or `ultra`, use that level and treat the rest as the task. If they start with `off`, stop ponytail mode. Otherwise use the default level and treat all arguments as the task.
