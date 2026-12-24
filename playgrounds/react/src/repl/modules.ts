import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";

import * as Shared from "@xingxingmofashu/ui";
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
const sharedModule = Object.assign(Object.create(null), Shared, {
  default: Shared,
});
const reactUIModule = Object.assign(Object.create(null), ReactUI, {
  default: ReactUI,
});

const replModules = {
  react: reactModule,
  "react/jsx-runtime": reactJsxRuntimeModule,
  "@xingxingmofashu/ui": sharedModule,
  "@xingxingmofashu/ui/react": reactUIModule,
  "@xingxingmofashu/ui/react/accordion": reactUIModule,
  "@xingxingmofashu/ui/react/button": reactUIModule,
  "@xingxingmofashu/ui/react/dialog": reactUIModule,
  "lucide-react": createIconModule(),
};

const reactGlobals = { React };

export { reactGlobals, replModules as reactModules };
