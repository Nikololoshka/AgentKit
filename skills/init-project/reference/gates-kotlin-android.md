# Gates: Kotlin and Android

| Job | Tool | Gate command |
| --- | --- | --- |
| Format and style | ktlint, through Spotless | `./gradlew spotlessCheck` (fix: `spotlessApply`) |
| Code quality | detekt | `./gradlew detekt` |
| Android lint | Android Lint (Gradle built-in) | `./gradlew lint` |
| Architecture | Konsist | tests in the suite |

## Spotless and ktlint

Spotless is a Gradle (or Maven) plugin that wraps ktlint, ktfmt and google-java-format behind `spotlessCheck` (fails on unformatted code) and `spotlessApply` (fixes). ktlint reads `.editorconfig`. For a Kotlin-only project, ktlint directly is simpler. ktfmt is a formatter only; pick one formatter.

Version policy: ktlint's stable 1.8.0 dates from November 2025 and 2.0 is in alpha. Its Maven group is still `com.pinterest.ktlint`. Pin the version.

## detekt

Complexity, smells and bugs, with baselines (adopt on old code) and SARIF output.

- Stable 1.23.8 dates from February 2025 and was built against Kotlin 2.0.21; support for newer Kotlin is unchecked. It crashed on JDK 25 and has no 1.x release since.
- 2.0 is alpha only, needs Gradle 8.14.3 or newer, uses the plugin id and group `dev.detekt`, and its README recommends it over 1.x. On a recent JDK or Kotlin, plan for 2.0. Pin whichever is chosen.

## Android Lint

Built into the Android Gradle plugin. Make it a gate in the module's `android { lint { } }` block: `warningsAsErrors = true`, `abortOnError = true`, with a `baseline` file for old findings.

## Konsist

Kotlin source-level architecture and convention rules (layers, naming) written as JUnit or Kotest tests; a violated rule fails the test run. Pre-1.0, a library inside the suite. ArchUnit is the bytecode-level equivalent for Java.

## Conditional

- Mixed Java and Kotlin: Error Prone checks Java on every compile (JDK 21 or newer to run; per-check `-Xep:Check:ERROR`), with NullAway for `@Nullable` null safety.
- Vulnerabilities: OSV-Scanner over the Gradle lockfiles (enable dependency locking). OWASP dependency-check moved to `dependency-check/DependencyCheck` and needs an NVD API key to run at a usable speed.
- Coverage: JaCoCo, with diff-cover reading its report.
- Detekt, ktlint and Spotless all run through Gradle: the hook and CI both call the same Gradle task.
