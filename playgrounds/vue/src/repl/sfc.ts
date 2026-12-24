import { compileScript, compileTemplate, parse } from "vue/compiler-sfc";

function formatErrors(errors: readonly unknown[]) {
  return errors
    .map((error) =>
      error instanceof Error
        ? error.message
        : String((error as { message?: unknown })?.message ?? error),
    )
    .join("\n");
}

function compileVueSfc(source: string) {
  const { descriptor, errors } = parse(source, { filename: "App.vue" });

  if (errors.length > 0) {
    throw new Error(formatErrors(errors));
  }

  if (!descriptor.template && !descriptor.script && !descriptor.scriptSetup) {
    throw new Error(
      "Add a <template> or <script> block to the Vue component.",
    );
  }

  let code = "";
  let compiledScript: ReturnType<typeof compileScript> | null = null;

  if (descriptor.script || descriptor.scriptSetup) {
    compiledScript = compileScript(descriptor, {
      id: "repl-app",
      genDefaultAs: "__sfc__",
      inlineTemplate: Boolean(descriptor.scriptSetup && descriptor.template),
    });

    code += `${compiledScript.content}\n`;
  } else {
    code += "const __sfc__ = {};\n";
  }

  if (descriptor.template && !descriptor.scriptSetup) {
    const compiledTemplate = compileTemplate({
      source: descriptor.template.content,
      filename: "App.vue",
      id: "repl-app",
      compilerOptions: {
        bindingMetadata: compiledScript?.bindings,
      },
    });

    if (compiledTemplate.errors.length > 0) {
      throw new Error(formatErrors(compiledTemplate.errors));
    }

    const renderCode = compiledTemplate.code.replace(
      /\bexport\s+function\s+render\b/,
      "function render",
    );

    code += `${renderCode}\n__sfc__.render = render;\n`;
  }

  code += "export default __sfc__;\n";

  return code;
}

export { compileVueSfc };
