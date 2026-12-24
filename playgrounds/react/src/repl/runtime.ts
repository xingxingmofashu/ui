import type {
  ReplOutput,
  ReplRunResult,
} from "@xingxingmofashu/playground-repl";
import { formatValue } from "@xingxingmofashu/playground-repl";
import * as React from "react";

function createRenderableNode(value: unknown, allowText: boolean) {
  if (React.isValidElement(value)) return value;

  if (typeof value === "function") {
    return React.createElement(value as React.ElementType);
  }

  if (value !== null && typeof value === "object" && "$$typeof" in value) {
    return React.createElement(value as React.ElementType);
  }

  if (allowText && (typeof value === "string" || typeof value === "number")) {
    return value;
  }

  return null;
}

function resolveReactOutput(result: ReplRunResult): ReplOutput {
  if (result.didRender) {
    const node = createRenderableNode(result.rendered, true);

    if (node !== null) {
      return { kind: "render", view: node };
    }

    return {
      kind: "result",
      resultText: formatValue(result.rendered),
    };
  }

  if (result.defaultExport !== undefined) {
    const node = createRenderableNode(result.defaultExport, true);

    if (node !== null) {
      return { kind: "default", view: node };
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

  const node = createRenderableNode(result.completion, false);

  if (node !== null) {
    return { kind: "completion", view: node };
  }

  return {
    kind: "result",
    resultText: formatValue(result.completion),
  };
}

export { resolveReactOutput };
