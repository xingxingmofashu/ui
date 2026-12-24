import { createTemplates } from "@xingxingmofashu/playground-repl";

import welcomeCode from "./welcome.tsx?raw";

const blankCode = `import { Button } from "@xingxingmofashu/ui/react/button";

export default function App() {
  return <Button>Click me</Button>;
}
`;

const { BLANK_ID, WELCOME_ID, getTemplate } = createTemplates({
  welcomeCode,
  blankCode,
});

export { BLANK_ID, WELCOME_ID, getTemplate, welcomeCode };
