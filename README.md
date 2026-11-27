# AgentKit

My personal dev kit for Claude Code and OpenCode: a collection of skills and slash commands for everyday development work. Skills are invoked explicitly, so installing the kit never changes behavior on its own. New skills and commands get added to the table below as the kit grows.

## Install

### Claude Code

```text
/plugin marketplace add Nikololoshka/AgentKit
/plugin install agentkit@agentkit
```

### OpenCode

```sh
opencode plugin add github:Nikololoshka/AgentKit
```

## Skills and commands

| Skill | Claude Code command | Description |
| --- | --- | --- |
| `ponytail` | `/agentkit:ponytail [lite\|full\|ultra\|off] <task>` | Minimal, complete solutions for development tasks. |
| `ponytail-review` | `/agentkit:ponytail-review [branch \| PR link \| files]` | Review a change for correctness, safety, load, tests, speed, and simplicity. With no argument, reviews uncommitted changes or the last commit. Does not edit code. |
