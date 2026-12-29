import * as Vue from "vue";

import * as Utils from "@xingxingmofashu/ui";
import * as UIVue from "@xingxingmofashu/ui/vue";

import { createIconModule } from "./icons";

const vueModule = Object.assign(Object.create(null), Vue, { default: Vue });
const utilsModule = Object.assign(Object.create(null), Utils, {
  default: Utils,
});
const uiVueModule = Object.assign(Object.create(null), UIVue, {
  default: UIVue,
});

const vueModules = {
  vue: vueModule,
  "@xingxingmofashu/ui": utilsModule,
  "@xingxingmofashu/ui/vue": uiVueModule,
  "@xingxingmofashu/ui/vue/accordion": uiVueModule,
  "@xingxingmofashu/ui/vue/alert-dialog": uiVueModule,
  "@xingxingmofashu/ui/vue/button": uiVueModule,
  "@xingxingmofashu/ui/vue/checkbox": uiVueModule,
  "@xingxingmofashu/ui/vue/dialog": uiVueModule,
  "@xingxingmofashu/ui/vue/field": uiVueModule,
  "@xingxingmofashu/ui/vue/input": uiVueModule,
  "@xingxingmofashu/ui/vue/popover": uiVueModule,
  "@xingxingmofashu/ui/vue/radio": uiVueModule,
  "@xingxingmofashu/ui/vue/switch": uiVueModule,
  "@xingxingmofashu/ui/vue/textarea": uiVueModule,
  "@xingxingmofashu/ui/vue/tooltip": uiVueModule,
  "@lucide/vue": createIconModule(),
};

const vueGlobals = { Vue };

export { vueGlobals, vueModules };
