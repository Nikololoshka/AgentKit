# Gates: Go

| Job | Tool | Gate command |
| --- | --- | --- |
| Lint and format | golangci-lint v2 | `golangci-lint run`, `golangci-lint fmt --diff` |
| Vulnerabilities | govulncheck | `govulncheck ./...` (text output) |
| Architecture | depguard, or go-arch-lint | `go-arch-lint check` |
| Coverage | go-test-coverage | `.testcoverage.yml` ratchet |

## golangci-lint

One runner for the linters and the formatter. GPL-3.0. Choose linters deliberately.

- Enable `gofumpt` and `gci` as formatters in the v2 config; standalone binaries add nothing.
- gosec, errcheck, revive and staticcheck are already inside it.
- `golangci-lint custom` builds a binary with your own analyzers. Pin its version to the rest of the toolchain and check that pin in CI. nilaway fits there for teams that accept its noise (no releases, only pseudo-versions).

## govulncheck

Official scanner with symbol-level reachability and call stacks, covering modules and the standard library you actually call.

- `-json`, `-format sarif` and `-format openvex` exit 0 whatever they find. Gate on the text output, or run text mode as a second step.
- Blind to calls through `reflect`; conservative for interface and function-pointer calls.
- Real releases are tags of the module `golang.org/x/vuln`; the GitHub repo is a mirror with stale releases.
- Multi-language repos: OSV-Scanner also applies.

## Architecture

- A simple rule ("domain must not import infra"): depguard inside golangci-lint, no new tool.
- Layer rules: go-arch-lint, one `.go-arch-lint.yml` of components by path and what each may import. Exits 1 on violation, JSON output, no SARIF, one main maintainer. A leaf component with no imports is declared with `anyVendorDeps`. Import-level only: a call-shape rule needs ast-grep. arch-go is the alternative when naming and function rules matter.

## Coverage

go-test-coverage fails when total, per-package or per-file coverage drops below a threshold, locally, and can diff against the base branch. GPL-3.0, one main maintainer, measures lines not test quality. Keep the floor in `.testcoverage.yml` and ratchet it up. Pair with diff-cover for changed lines.

## Generated code

Regenerate (`go generate`, sqlc, protobuf) in CI and fail on `git status --porcelain` differences.
