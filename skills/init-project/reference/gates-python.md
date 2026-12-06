# Gates: Python

| Job | Tool | Gate command |
| --- | --- | --- |
| Lint and format | Ruff | `ruff check`, `ruff format --check` |
| Types | pyright, Pyrefly or ty | see below |
| Unused dependencies | deptry | `deptry .` |
| Dead code across modules | vulture | needs a whitelist |
| Import contracts | import-linter | `lint-imports` |
| Lockfile freshness | uv | `uv lock --check` |
| Coverage | coverage.py | `[report] fail_under` |

## Ruff

Replaces Flake8, isort, pyupgrade and Black. Enable rule groups deliberately:

- `S` (security, overlaps Bandit), `D` (docstrings, replaces pydocstyle), `C901` and `PLR09xx` (complexity thresholds, replace xenon and radon), `TID` (banned imports).
- No type checking and no custom-rule plugins; use ast-grep for custom rules.
- Output formats: `json`, `junit`, `github`, `gitlab`, `sarif`.

## Type checking

No clear winner; pin whichever is chosen, since releases may add errors.

- **pyright**: most battle-tested, least churn. JSON output, no baseline, no SARIF; needs Node or the PyPI wrapper.
- **Pyrefly**: stable since 1.0, MIT, SARIF/JSON/JUnit output, baseline and `pyrefly suppress`, `pyrefly init` migrates mypy or pyright config. Any release may add errors: pin and suppress on upgrade.
- **ty** (Ruff and uv authors): fast but beta (0.0.x), and does not load mypy plugins (a pydantic.mypy rejection goes unreported). Choose it when speed beats stability.
- mypy remains valid where its plugins are needed. Zuban is AGPL.

## deptry

Unused, missing and transitive dependencies. Static analysis misses dynamic imports.

## vulture

Unused functions, classes and variables across modules, which Ruff cannot see. Heuristic: framework entry points (Django, pytest fixtures) go in a whitelist; use `--min-confidence`.

## import-linter

Contracts in `pyproject.toml` or `.importlinter`: `layers`, `forbidden`, `independence`, `protected`, `acyclic_siblings`, custom. Imports only, not calls. tach is the alternative for public-interface rules.

## Conditional

- **Bandit** for projects that load PyTorch models or download from Hugging Face: select only `B614,B615`, which Ruff `S` misses; running both full suites overlaps. A file Bandit cannot parse still exits 0, so also fail on a non-empty JSON `errors` list.
- **uv projects:** `uv lock --check` or `uv sync --locked` as the lockfile gate. pip-tools is the `requirements.txt` equivalent.
- **Vulnerabilities:** OSV-Scanner across the repo, or pip-audit (`--locked` for lockfiles) as the native tool.
- **Django:** django-upgrade rewrites code to the target version's idioms and fails CI when files would change; django-migration-linter (`lintmigrations`) flags migrations not backward compatible with running code.
- **Mutation testing:** mutmut and cosmic-ray exist; neither is a vetted pick.
