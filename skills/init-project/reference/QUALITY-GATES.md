# Quality gates

A gate is a check that exits non-zero on a violation and runs where it cannot be skipped. A report nobody reads is not a gate. Per-language tool picks live in `gates-<language>.md`; this file holds what every language shares.

Pick only the entries that fit the project. A tool the project already runs in CI for the same job stays; replace it only on the user's request.

## Wiring

- **Three tiers.** Staged-file hook: seconds-fast checks on changed files (format, lint, secrets, commit message). Pre-push hook: whole-project checks (type check, full lint, unused dependencies). CI: everything, including network and database checks. A hook is a convenience and `--no-verify` skips it, so a check living only in a hook is not enforced.
- **One aggregate command** (`check`, optionally `fix` for safe autofixes) that CI also calls, so hook and CI cannot drift apart.
- **One toolchain file** read by developers and CI, pinning tool versions: the project's own (lockfile, `package.json`, `rust-toolchain.toml`, Gradle wrapper) before any new one. Look up the latest release when pinning, since versions in any document go stale.
- **Hook runner:** hk (one `hk.pkl`, parallel, ships ready-made steps for Ruff, Oxlint, rustfmt, golangci-lint and more). Builtins run a tool without installing it, so pin the tools in the toolchain file. Keep the project's runner (husky, lefthook, pre-commit) if it has one.
- **Exit codes.** Verify each tool fails on a violation. Several exit 0 by default; the per-language files name them.
- **Scheduled runs.** Checks that read external data (vulnerability databases) also run on a schedule, since a new advisory can fail a build with no change on your side.

## Adopting on existing code

A new check on old code fails. Surface that, then:

1. Run each tool across the project and count findings per rule.
2. Apply safe autofixes one tool per commit and read the diff. An autofix that deletes code (Knip `--fix`, cargo-machete `--fix`) is never run unattended.
3. Baseline the rest (`--ignore-known`, detekt baseline, Pyrefly/ty suppress) so new violations fail while old ones stay listed.
4. Exceptions are narrow: one path, one rule, a reason. A rule is never turned off, and a check is never downgraded to a warning to pass. A suppression that hides a security or risk finding carries a review date, and a CI script fails when the date passes.

## Proving a gate

Done when, for every gate added: the aggregate command passes on the clean tree; one real violation on a scratch branch makes it exit non-zero and is reverted; CI runs the same command. A gate never seen failing is not known to work. Report what could not be run (needs network, database or token).

## Coverage

Set a floor in the tool's config below the measured value so noise passes and a drop fails; raise it when coverage rises, never lower it. A diff-coverage gate (diff-cover reads Cobertura, Clover, JaCoCo, lcov) fails when the lines a pull request changed fall below a threshold, on any stack. Mutation testing (StrykerJS for JS/TS) gates only the files the pull request changed.

## Generated code

Regenerate in CI and fail when `git status --porcelain` shows a difference. Generated files carry a `DO NOT EDIT` header and are named in `AGENTS.md`.

## Cross-language gates

- **Secrets:** Betterleaks over files, history and pull requests; reads Gitleaks-style rules. Pin the version.
- **Vulnerabilities:** OSV-Scanner over lockfiles for any ecosystem, scheduled as well as on pull requests. Not an image scanner. A language-native scanner (govulncheck, cargo-deny) replaces it only for that language.
- **Dependency updates:** Renovate, with a minimum release age to dodge freshly compromised releases.
- **Commit format:** commitlint (Node) over the pushed range when Conventional Commits is wanted.
- **Custom rules:** ast-grep for project-specific syntax rules (banned calls, import boundaries), with rule tests kept beside the rules. One file at a time: no cross-file or type information.
- **Spelling and links:** typos; lychee (network-bound, so scheduled or pre-push, with a GitHub token and cache).
- **Agent files:** agnix lints `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, hooks and MCP configs.

## Rules for `AGENTS.md`

Add only rules a check backs:

- the command that runs every check, which must pass before a change is done;
- generated files are never edited by hand;
- lint rules are never disabled to pass a change; exceptions are narrow, carry a reason and need a human decision.

An instruction without a check is advice: prefer adding the check.

## Several agents on one machine

Heavy commands (type check, full lint, test suite) started by many agents at once starve each other. Run them through a small wrapper holding one of a few machine-wide `flock` slots, skipped in CI. The wrapper is not nested: a heavy command started inside a held slot runs at once.
