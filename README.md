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

| Skill | Command | Description |
| --- | --- | --- |
| `ponytail` | `/agentkit:ponytail [lite\|full\|ultra\|off] <task>` | Minimal, complete solutions for development tasks. |
| `ponytail-review` | `/agentkit:ponytail-review [branch \| PR link \| files]` | Review a change for correctness, safety, load, tests, speed, and simplicity. With no argument, reviews uncommitted changes or the last commit. Does not edit code. |
| `grill-me` | `/agentkit:grill-me [plan or idea]` | Relentless interview to sharpen a plan or design. Delegates to `grilling`. |
| `grilling` | none | The interview loop behind `grill-me`: rounds of numbered questions with recommended answers. |
| `wayfinder` | `/agentkit:wayfinder [idea \| map]` | Plan work too big for one session as a map of decision tickets on the issue tracker. |
| `init-project` | `/agentkit:init-project [claude\|opencode\|both]` | Initialize the current repo for agent work: analyze the project and harness, then set up `AGENTS.md`, `CLAUDE.md`, permissions, and formatters. |
| `writing-for-agents` | none | Reference for writing skills, `AGENTS.md`, and `CLAUDE.md`. |
| `research` | none | Investigate a question against primary sources and capture findings as Markdown. Used by `wayfinder`. |
| `prototype` | none | Build a throwaway prototype to answer a design question. Used by `wayfinder`. |
| `domain-modeling` | none | Build and sharpen the domain model: `GLOSSARY.md` and ADRs. Used by `wayfinder`. |

## Credits

`grill-me`, `grilling`, `wayfinder`, `writing-for-agents`, `research`, `prototype`, and `domain-modeling` come from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT, © Matt Pocock).

`ponytail` and `ponytail-review` come from [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT, © DietrichGebert).
