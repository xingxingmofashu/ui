import type { ComponentType } from "react";

type ExampleName = string;

const demoLoaders = import.meta.glob<{ default: ComponentType }>("./*/*.tsx");

const sourceLoaders = import.meta.glob<{ default: string }>("./*/*.tsx", {
  query: "?raw",
});

const vueSourceLoaders = import.meta.glob<{ default: string }>("./*/*.vue", {
  query: "?raw",
});

const demoCache = new Map<string, Promise<ComponentType>>();
const sourceCache = new Map<string, Promise<string>>();
const vueSourceCache = new Map<string, Promise<string>>();

function toPath(name: string) {
  return `./${name}.tsx`;
}

function loaderFor<T>(
  loaders: Record<string, () => Promise<T>>,
  name: string,
): () => Promise<T> {
  const loader = loaders[toPath(name)];

  if (!loader) {
    throw new Error(
      `Unknown example "${name}". Expected docs/components/examples/${name}.tsx.`,
    );
  }

  return loader;
}

function cached<T>(cache: Map<string, Promise<T>>, name: string, load: () => Promise<T>) {
  const existing = cache.get(name);

  if (existing) {
    return existing;
  }

  const promise = load().catch((error: unknown) => {
    cache.delete(name);
    throw error;
  });

  cache.set(name, promise);

  return promise;
}

/** Loads one live example demo on demand. */
function loadExampleDemo(name: ExampleName) {
  return cached(demoCache, name, async () => {
    const demo = (await loaderFor(demoLoaders, name)()).default;

    if (!demo) {
      throw new Error(
        `Example "${toPath(name)}" must default-export a component.`,
      );
    }

    return demo;
  });
}

/** Loads one example's raw source on demand. */
function loadExampleSource(name: ExampleName) {
  return cached(sourceCache, name, async () => {
    const source = (await loaderFor(sourceLoaders, name)()).default;

    if (typeof source !== "string") {
      throw new Error(`Missing raw source for example "${toPath(name)}".`);
    }

    return source;
  });
}

/** Loads one Vue example's raw SFC source on demand. */
function loadVueExampleSource(name: ExampleName) {
  return cached(vueSourceCache, name, async () => {
    const loader = vueSourceLoaders[`./${name}.vue`];

    if (!loader) {
      throw new Error(
        `Unknown Vue example "${name}". Expected docs/components/examples/${name}.vue.`,
      );
    }

    const source = (await loader()).default;

    if (typeof source !== "string") {
      throw new Error(
        `Missing raw Vue source for example "${name}.vue".`,
      );
    }

    return source;
  });
}

export { loadExampleDemo, loadExampleSource, loadVueExampleSource };
export type { ExampleName };
