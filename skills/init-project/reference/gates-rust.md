# Gates: Rust

| Job | Tool | Gate command |
| --- | --- | --- |
| Lint | Clippy | `cargo clippy --all-targets -- -D warnings` |
| Format | rustfmt | `cargo fmt --check` |
| Dependency policy and advisories | cargo-deny | `cargo deny check` |
| Unused dependencies | cargo-machete or cargo-shear | `cargo machete` |
| Published API compatibility | cargo-semver-checks | libraries only |

Clippy and rustfmt ship with the toolchain: pin the toolchain (`rust-toolchain.toml`) and they pin with it. Their GitHub releases are not meaningful.

## cargo-deny

One `deny.toml` with four checks: `advisories` (RustSec), `licenses`, `bans` (denied and duplicate crates), `sources` (registries, git). Non-zero exit on failure. Metadata only, not dependency source; the policy file needs maintenance. It covers the cargo-audit job, so running both is overlap. Run `advisories` on a schedule too.

## Unused dependencies

- **cargo-machete**: fast, text search, stable Rust, no compile. False positives and misses macro-generated uses: ignore them in Cargo.toml metadata. `--with-metadata` can modify lockfile or metadata.
- **cargo-shear**: static analysis, also finds misplaced dev/build dependencies and unlinked source files, with `--deny-warnings` and JSON output. Macro-generated imports need `--expand` (nightly, slow).
- List one, not both. `--fix` is never run unattended. cargo-udeps needs nightly.

## cargo-semver-checks

For published libraries: fails on API changes that break semver against the last release, using rustdoc JSON. Behavioural breaks go undetected, and a new Rust release can lag support.

## Conditional

- Custom lints beyond Clippy: dylint (lints as dynamic libraries tied to a nightly compiler); ast-grep for syntax-only rules.
- Coverage: `cargo-llvm-cov` can enforce `--fail-under-lines`; pair with diff-cover (llvm-cov output).
