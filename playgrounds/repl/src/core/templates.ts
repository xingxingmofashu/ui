import type { ReplTemplates } from "./adapter";

function createTemplates(input: {
  welcomeCode: string;
  blankCode: string;
}): ReplTemplates {
  const WELCOME_ID = "__welcome__";
  const BLANK_ID = "__blank__";

  function getTemplate(id: string) {
    if (id === WELCOME_ID) return input.welcomeCode;
    if (id === BLANK_ID) return input.blankCode;

    return null;
  }

  return {
    WELCOME_ID,
    BLANK_ID,
    getTemplate,
    welcomeCode: input.welcomeCode,
  };
}

export { createTemplates };
