# Gates: TypeScript and JavaScript

| Job | Tool | Gate command |
| --- | --- | --- |
| Lint and format | Oxlint and oxfmt | `oxlint --deny-warnings`, `oxfmt --check` |
| Types | TypeScript | `tsc --noEmit`, `strict` on |
| Dead code and unused dependencies | Knip | `knip` |
| Import graph | dependency-cruiser | `depcruise` |
| Monorepo versions | syncpack | monorepos only |
| Mutation testing | StrykerJS | changed files only |

## Oxlint and oxfmt

Rust-native linter (ESLint-compatible rules) and formatter (Prettier-compatible): one fast toolchain instead of ESLint plus Prettier.

- Oxlint exits 0 on warnings. Pass `--deny-warnings` in CI.
- oxfmt is pre-1.0.
- Vue, Svelte and Angular template files are not linted, and the plugin ecosystem is smaller than ESLint's. Keep ESLint with typescript-eslint, and Prettier for formatting, only where the project depends on those. Never run both over the same rules; `eslint-plugin-oxlint` disables the overlap. typescript-eslint does not support TypeScript 7 yet, so type-aware ESLint needs TypeScript 6 installed beside it.
- React rules are off until `react` is in `plugins`. List the defaults too (`typescript`, `unicorn`, `oxc`), because a `plugins` list replaces them.
- Effect anti-patterns (derived state, effect chains, events handled in effects): enable `react/no-deriving-state-in-effects` and load `eslint-plugin-react-you-might-not-need-an-effect` through `jsPlugins` (alpha).
- Type-aware linting (`--type-aware`) needs TypeScript 7.

## TypeScript

`tsc --noEmit` with `strict`. TypeScript 7 is the native compiler. Its compiler API is not ready, so tools that import `typescript` may need TypeScript 6 beside it.

## Knip

Unused files, exports and dependencies. Monorepos need configuration. `--fix` is never run unattended.

## dependency-cruiser

Import-graph rules: forbidden paths, cycles, orphans, dev dependencies in production code. Non-zero exit, JSON output, `--ignore-known` baselines old violations. Static analysis misses dynamic imports; no autofix. Pick it over `eslint-plugin-boundaries` unless editor feedback matters, and run only one of them.

## syncpack

One version of each dependency and consistent ranges across a monorepo. Package-manager catalogs reduce the need; Sherif is the narrower zero-config alternative.

## StrykerJS

A gate only on the files a pull request changed, with `thresholds.break` below 100 (equivalent mutants keep the score down). Skip the step when no source file changed, because a `--mutate` that matches nothing exits 1. A whole-project run is a scheduled report. In a pnpm install the runner must be named in `plugins`.

```sh
set -e
# Separate command, so a missing base ref (shallow clone) fails the step instead of passing it.
git diff --name-only --diff-filter=AM origin/main...HEAD -- \
  'src/*.ts' 'src/*.js' ':!*.test.*' ':!*.spec.*' ':!*.d.ts' > changed.txt
files=$(paste -sd, - < changed.txt)
[ -z "$files" ] || npx stryker run --mutate "$files"
```

## Conditional

- Published libraries: publint (package.json exports, main and files; check its strict flag, the default run exits 0 on suggestions) and arethetypeswrong (wrong or missing types under node10, node16 and bundler resolution).
- Bundle budget: size-limit, when bundle size is a requirement.
- CSS: Stylelint, formatting left to the formatter.
- Rendered accessibility: axe-core through `@axe-core/playwright` in tests, failing when `violations` is non-empty.
- Coverage thresholds live in the test runner (Vitest `coverage.thresholds`); pair with diff-cover.
- Package-manager hygiene: pnpm 11 defaults `minimumReleaseAge` to 1440 minutes and `blockExoticSubdeps` to true.
