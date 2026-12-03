import { defineConfig } from "oxfmt";

export default defineConfig({
  arrowParens: "always",
  jsdoc: true,
  printWidth: 80,
  singleQuote: false,
  quoteProps: "preserve",
  sortPackageJson: false,
  trailingComma: "all",
  proseWrap: "always",
  sortImports: {
    groups: [
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
    newlinesBetween: true,
  },
});
