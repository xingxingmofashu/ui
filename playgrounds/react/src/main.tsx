import { createRoot } from "react-dom/client";

import "@xingxingmofashu/playground-repl/styles.css";

import { reactPlayground } from "./repl/adapter";
import { Repl } from "./repl/repl";
import { ThemeProvider } from "./theme";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Playground root element was not found");
}

createRoot(container).render(
  <ThemeProvider>
    <Repl adapter={reactPlayground} />
  </ThemeProvider>,
);
