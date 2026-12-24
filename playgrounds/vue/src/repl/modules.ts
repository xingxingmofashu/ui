import * as Vue from "vue";

import * as Shared from "@xingxingmofashu/ui";
import * as UIVue from "@xingxingmofashu/ui/vue";

const vueModule = Object.assign(Object.create(null), Vue, { default: Vue });
const sharedModule = Object.assign(Object.create(null), Shared, {
  default: Shared,
});
const uiVueModule = Object.assign(Object.create(null), UIVue, {
  default: UIVue,
});

const vueModules = {
  vue: vueModule,
  "@xingxingmofashu/ui": sharedModule,
  "@xingxingmofashu/ui/vue": uiVueModule,
  "@xingxingmofashu/ui/vue/accordion": uiVueModule,
  "@xingxingmofashu/ui/vue/button": uiVueModule,
  "@xingxingmofashu/ui/vue/dialog": uiVueModule,
};

const vueGlobals = { Vue };

export { vueGlobals, vueModules };
