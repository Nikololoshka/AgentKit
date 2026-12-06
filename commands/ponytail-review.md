---
description: Review a change with the ponytail-review skill (report only, no code edits)
argument-hint: "[branch | PR link | files]"
metadata:
  author: Dietrich Gebert
  source: https://github.com/DietrichGebert/ponytail
  license: MIT
  kit: AgentKit
---

Load the `ponytail-review` skill and follow it for this request. Do not edit any code.

Review target: $ARGUMENTS

If no target is given, use the skill's default (uncommitted changes, else the last commit).
