/**
 * Replaces the `nodeBuiltinModules` option that `unicorn/import-style` no
 * longer has: modules imported with the `node:` protocol must be imported with
 * a default import.
 *
 * ```ts
 * import fs from "node:fs"; // ✅
 * import { readFile } from "node:fs"; // ❌
 * ```
 *
 * Only named imports are reported. Namespace imports (`import * as fs`) are
 * reported by `import/no-namespace`, and `import { default as fs }` by
 * `import/no-named-default`. Type-only imports are allowed, since they don't
 * exist at runtime. Imports without the `node:` protocol aren't checked.
 *
 * @import {RuleTester} from "oxlint/plugins-dev"
 */

/** @type {Parameters<RuleTester["run"]>[1]} */
export const nodeBuiltinDefaultImport = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Enforce default imports for `node:` modules.",
    },
    messages: {
      named: 'Use a default import for "{{source}}" instead of named imports.',
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source.value;

        if (!source.startsWith("node:") || node.importKind === "type") {
          return;
        }

        const hasNamed = node.specifiers.some(
          (specifier) =>
            specifier.type === "ImportSpecifier" &&
            specifier.importKind !== "type" &&
            !(
              specifier.imported.type === "Identifier" &&
              specifier.imported.name === "default"
            ),
        );

        if (hasNamed) {
          context.report({ node, messageId: "named", data: { source } });
        }
      },
    };
  },
};
