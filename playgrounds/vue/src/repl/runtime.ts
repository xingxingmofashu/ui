import {
  formatValue,
  type ReplOutput,
  type ReplRunResult,
} from "@xingxingmofashu/playground-repl";
import {
  Fragment,
  h,
  isVNode,
  type Component,
  type VNode,
} from "vue";

type VueView =
  | { type: "component"; component: Component }
  | { type: "vnode"; vnode: VNode }
  | { type: "text"; text: string };

function isVueView(value: unknown): value is VueView {
  if (value === null || typeof value !== "object") return false;

  const type = (value as { type?: unknown }).type;

  return type === "component" || type === "vnode" || type === "text";
}

function isVueComponent(value: unknown): value is Component {
  if (typeof value === "function") return true;
  if (value === null || typeof value !== "object") return false;

  return (
    "setup" in value ||
    "render" in value ||
    "template" in value ||
    "__vccOpts" in value
  );
}

function toVueView(value: unknown, allowText: boolean): VueView | null {
  if (isVNode(value)) {
    return { type: "vnode", vnode: value };
  }

  if (Array.isArray(value) && value.length > 0 && value.every(isVNode)) {
    return { type: "vnode", vnode: h(Fragment, null, value) };
  }

  if (isVueComponent(value)) {
    return { type: "component", component: value };
  }

  if (
    allowText &&
    (typeof value === "string" || typeof value === "number")
  ) {
    return { type: "text", text: String(value) };
  }

  return null;
}

function resolveVueOutput(result: ReplRunResult): ReplOutput {
  if (result.didRender) {
    const view = toVueView(result.rendered, true);

    if (view) {
      return { kind: "render", view };
    }

    return {
      kind: "result",
      resultText: formatValue(result.rendered),
    };
  }

  if (result.defaultExport !== undefined) {
    const view = toVueView(result.defaultExport, true);

    if (view) {
      return { kind: "default", view };
    }

    if (result.defaultExport === null) {
      return { kind: "none" };
    }

    return {
      kind: "result",
      resultText: formatValue(result.defaultExport),
    };
  }

  if (result.completion === undefined) {
    return { kind: "none" };
  }

  const view = toVueView(result.completion, false);

  if (view) {
    return { kind: "completion", view };
  }

  return {
    kind: "result",
    resultText: formatValue(result.completion),
  };
}

function normalizeError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}

export { isVueView, normalizeError, resolveVueOutput };
export type { VueView };
