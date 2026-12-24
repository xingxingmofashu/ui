import { monaco } from "./monaco";
import {
  ReplExecutionError,
  evaluateCompiledModule,
  flattenDiagnosticMessage,
  type ReplRunOptions,
  type ReplRunResult,
} from "./runtime";

type ReplCompileOptions = ReplRunOptions & {
  transformSource?: (source: string) => Promise<string> | string;
};

let compileModel: monaco.editor.ITextModel | null = null;
let compileUri: string | null = null;

function getCompileModel(source: string, fileName: string) {
  const extension = fileName.endsWith(".tsx") ? ".tsx" : ".ts";
  const uri = `file:///repl-compile${extension}`;

  if (
    !compileModel ||
    compileModel.isDisposed() ||
    compileUri !== uri
  ) {
    compileModel?.dispose();
    const parsed = monaco.Uri.parse(uri);
    const existing = monaco.editor.getModel(parsed);
    compileModel =
      existing ?? monaco.editor.createModel(source, "typescript", parsed);
    compileUri = uri;
  }

  if (compileModel.getValue() !== source) {
    compileModel.setValue(source);
  }

  return compileModel;
}

async function getTypeScriptWorker() {
  let lastError: unknown;

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      return await monaco.typescript.getTypeScriptWorker();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => window.setTimeout(resolve, 50));
    }
  }

  throw new Error(
    `The TypeScript language service did not start: ${String(lastError)}`,
  );
}

async function compileTsx(source: string, fileName = "App.tsx") {
  const model = getCompileModel(source, fileName);
  const getWorker = await getTypeScriptWorker();
  const modelFileName = model.uri.toString();
  const worker = await getWorker(model.uri);

  const diagnostics = await worker.getSyntacticDiagnostics(modelFileName);

  if (diagnostics.length > 0) {
    const diagnostic = diagnostics[0];
    const position = model.getPositionAt(diagnostic.start ?? 0);

    throw new Error(
      `Syntax error at ${position.lineNumber}:${position.column}: ${flattenDiagnosticMessage(diagnostic.messageText)}`,
    );
  }

  const emit = await worker.getEmitOutput(modelFileName);
  const output = emit.outputFiles.find((file) => file.name.endsWith(".js"));

  if (!output) {
    const diagnostic = emit.diagnostics?.[0];

    throw new Error(
      diagnostic
        ? flattenDiagnosticMessage(diagnostic.messageText)
        : "The TypeScript compiler did not emit JavaScript.",
    );
  }

  return output.text;
}

type ReplCompileResult = ReplRunResult & {
  durationMs: number;
};

async function runRepl(
  source: string,
  options: ReplCompileOptions,
): Promise<ReplCompileResult> {
  const startedAt = performance.now();
  let compiled: string;

  try {
    const input = options.transformSource
      ? await options.transformSource(source)
      : source;

    compiled = await compileTsx(input, options.fileName);
  } catch (error) {
    throw new ReplExecutionError("compile", error);
  }

  const result = evaluateCompiledModule(compiled, options);

  return {
    ...result,
    durationMs: performance.now() - startedAt,
  };
}

export { runRepl };
export type { ReplCompileOptions };
