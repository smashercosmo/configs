---
"@smashercosmo/configs": minor
---

oxlint:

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
  `vitest/padding-around-test-blocks`, so every hook, `describe` block and group
  of `expect` calls needs blank lines around it too.
- `vitest/max-expects` allows 10 expects.
- `vitest/prefer-expect-assertions` only applies to async tests and to `expect`
  calls in callbacks or loops.
- `vitest/no-standalone-expect` accepts `base` alias.
- The peer dependencies are `oxlint >=1.96.0` and `oxlint-tsgolint >=7.0.2009`.
