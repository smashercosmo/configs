import { nodeBuiltinDefaultImport } from "./rules/node-builtin-default-import.mjs";

const plugin = {
  meta: { name: "smashercosmo" },
  rules: {
    "node-builtin-default-import": nodeBuiltinDefaultImport,
  },
};

// oxlint-disable-next-line import/no-default-export -- oxlint plugins require default export
export default plugin;
