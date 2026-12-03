# @smashercosmo/configs

## 0.4.0

### Minor Changes

- oxfmt:

  - `proseWrap` is `always`, so Markdown prose is wrapped at 80 columns.

- oxlint:

  - `typescript/no-unsafe-class-instance-assignment` is on.
  - The `jsdoc` rules apply to JS files (`*.{js,mjs,cjs,jsx}`) only, where JSDoc
    is the only place types live, so they now require types too, and
    `jsdoc/require-template-description` is on.
  - `unicorn/import-style` is replaced by the new
    `smashercosmo/node-builtin-default-import` rule: modules imported with the
    `node:` protocol need a default import (`import fs from "node:fs"`).
  - `regexp/hexadecimal-escape` asks for unicode escapes instead of hexadecimal
    ones.
  - In Vitest specs, `vitest/padding-around-all` replaces
    `vitest/padding-around-after-all-blocks` and
    `vitest/padding-around-test-blocks`, so every hook, `describe` block and
    group of `expect` calls needs blank lines around it too.
  - `vitest/max-expects` allows 10 expects.
  - `vitest/prefer-expect-assertions` only applies to async tests and to
    `expect` calls in callbacks or loops.
  - `vitest/no-standalone-expect` accepts `base` alias.
  - The peer dependencies are `oxlint >=1.96.0` and
    `oxlint-tsgolint >=7.0.2009`.

## 0.3.0

### Minor Changes

- Turn off the oxlint rules that only duplicate another check: a type-aware
  rule, a more precise rule of another plugin, or an error TypeScript reports
  anyway. Each of them says what covers it instead.
- TypeScript: `target` and `lib` are `es2025`, and `noImplicitReturns` is on.
  `ts/node` allows importing `.ts` files (`allowImportingTsExtensions`), and
  `ts/composite` emits declaration maps. `ts/base` no longer sets
  `esModuleInterop`, and `ts/dom` no longer adds `dom.iterable`, which `dom`
  includes.
