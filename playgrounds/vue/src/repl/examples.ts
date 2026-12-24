import {
  createExamples,
  getComponentMeta,
  groupOrder,
} from "@xingxingmofashu/playground-repl";

const loaders = import.meta.glob<string>(
  "../../../../docs/components/examples/*/basic.vue",
  {
    query: "?raw",
    import: "default",
  },
);

const examples = createExamples(loaders, {
  pattern: /examples\/([^/]+)\/basic\.vue$/,
  catalog: { getComponentMeta, groupOrder },
});

export { examples };
