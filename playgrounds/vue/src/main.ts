import { createApp } from "vue";

import "@xingxingmofashu/playground-repl/styles.css";

import App from "./app.vue";
import { vuePlayground } from "./repl/adapter";

createApp(App, { adapter: vuePlayground }).mount("#app");
