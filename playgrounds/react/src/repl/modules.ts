import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";

import * as Utils from "@xingxingmofashu/ui";
import * as ReactUI from "@xingxingmofashu/ui/react";

import { createIconModule } from "./icons";

const reactModule = Object.assign(Object.create(null), React, {
  default: React,
});
const reactJsxRuntimeModule = Object.assign(
  Object.create(null),
  ReactJsxRuntime,
  { default: ReactJsxRuntime },
);
const utilsModule = Object.assign(Object.create(null), Utils, {
  default: Utils,
});
const reactUIModule = Object.assign(Object.create(null), ReactUI, {
  default: ReactUI,
});

const replModules = {
  react: reactModule,
  "react/jsx-runtime": reactJsxRuntimeModule,
  "@xingxingmofashu/ui": utilsModule,
  "@xingxingmofashu/ui/react": reactUIModule,
  "@xingxingmofashu/ui/react/accordion": reactUIModule,
  "@xingxingmofashu/ui/react/alert-dialog": reactUIModule,
  "@xingxingmofashu/ui/react/button": reactUIModule,
  "@xingxingmofashu/ui/react/checkbox": reactUIModule,
  "@xingxingmofashu/ui/react/dialog": reactUIModule,
  "@xingxingmofashu/ui/react/field": reactUIModule,
  "@xingxingmofashu/ui/react/input": reactUIModule,
  "@xingxingmofashu/ui/react/popover": reactUIModule,
  "@xingxingmofashu/ui/react/radio": reactUIModule,
  "@xingxingmofashu/ui/react/switch": reactUIModule,
  "@xingxingmofashu/ui/react/textarea": reactUIModule,
  "@xingxingmofashu/ui/react/tooltip": reactUIModule,
  "lucide-react": createIconModule(),
};

const reactGlobals = { React };

export { reactGlobals, replModules as reactModules };
