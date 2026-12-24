import type { ReplExample, ReplExamples } from "./adapter";

type ExampleCatalog = {
  getComponentMeta: (id: string) => { title: string; group: string };
  groupOrder: readonly string[];
};

function createExamples(
  loaders: Record<string, () => Promise<string>>,
  options: {
    pattern: RegExp;
    catalog: ExampleCatalog;
  },
): ReplExamples {
  const examples: ReplExample[] = [];

  for (const [path, load] of Object.entries(loaders)) {
    const match = path.match(options.pattern);

    if (!match) continue;

    const [, component] = match;
    const meta = options.catalog.getComponentMeta(component);

    examples.push({
      id: `${component}/basic`,
      label: `${meta.title} · Basic`,
      group: meta.group,
      load,
    });
  }

  examples.sort((a, b) => a.label.localeCompare(b.label));

  const exampleGroups = options.catalog.groupOrder
    .map((group) => ({
      group,
      examples: examples.filter((example) => example.group === group),
    }))
    .filter((group) => group.examples.length > 0);

  const exampleById = new Map(
    examples.map((example) => [example.id, example]),
  );

  async function loadExampleCode(id: string) {
    const example = exampleById.get(id);

    if (!example) {
      throw new Error(`Unknown example "${id}".`);
    }

    return example.load();
  }

  return { exampleById, exampleGroups, loadExampleCode };
}

export { createExamples };
export type { ExampleCatalog };
