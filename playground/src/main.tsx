import { createRoot } from "react-dom/client";

import { Repl } from "./repl/repl";
import { ThemeProvider } from "./theme";
import "./styles.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Playground root element was not found");
}

createRoot(container).render(
  <ThemeProvider>
    <Repl />
  </ThemeProvider>,
);
