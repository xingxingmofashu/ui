# `@xingxingmofashu/ui` v2 架构与迁移方案

> 状态：方案文档（未改代码）
> 目标版本：v2.0.0
> 底层：`@ui-sdk/core` + `@ui-sdk/react` / `@ui-sdk/vue`（当前 `0.1.0-beta.26`，Apache-2.0）
> 入口：只保留 `@xingxingmofashu/ui/react`、`@xingxingmofashu/ui/vue`；根入口 `@xingxingmofashu/ui` 只放跨框架共用内容。

---

## 1. 结论摘要

- 用一个 npm 包、多入口发布：`@xingxingmofashu/ui`（共享层）、`/react`、`/vue`。
- 底层行为全部交给 UI SDK：组件不再基于 `@base-ui/react`，也不自己维护行为层。
- 组件 API 改为 **UI SDK 风格的部件（parts）组合**：导出 `Accordion` / `AccordionItem` / `AccordionTrigger` / `AccordionPanel` 这类部件；每个部件是带 Liquid Glass 主题的 UI SDK 部件封装。
- 根入口与 `/react`、`/vue` 一样是正式入口，但**不导出任何 React/Vue 组件**，只放：
  - 跨框架共享的主题 recipe（`theme/*`）
  - 玻璃预设数据与类型
  - 共享类型、类名合并/`ui` 工具
  - 共享图标 SVG 数据
  - 共享 CSS（tokens + glass material + Tailwind `@source`）
- v1 的视觉语言（Liquid Glass token、CSS 结构、暗色/亮色策略、glass preset 插件）保留；行为、data attribute、组件 API 按 UI SDK 重写。
- 首个 v2 支持 **React 19+** 与 **Vue 3.5+**，后续可复用同一套共享主题扩展到 Svelte / Solid / Web Components / Angular。
- UI SDK 目前是 beta：**精确锁定版本**，并把它收敛在适配层内部，降低后续升级成本。

---

## 2. 现状与目标对比

| 维度 | v1（当前） | v2（目标） |
| --- | --- | --- |
| 行为底层 | `@base-ui/react` | `@ui-sdk/core` + `@ui-sdk/react` / `@ui-sdk/vue` |
| 框架 | React 19 | React 19 + Vue 3.5 |
| 入口 | `.` 导出全部 React 组件；`./components/*`、`./composables/*` | `.` 共享层；`./react`、`./vue` 及按组件深路径 |
| 组件 API | 单结构聚合封装（`items` / `title` / `footer` / `entries` 等） | UI SDK 部件组合（parts），每个部件独立导出 |
| 样式 | Liquid Glass + Tailwind 4 + tailwind-variants，React 组件内联 `data-slot` | 同一套主题 recipe 由两个框架共用；保持 UI SDK 的 `data-slot` |
| 暗色/亮色 | 显式 `.dark` / `data-theme`，light 默认 | 不变 |
| 插件 | `./plugins/glass-preset`（React） | `/react/plugins/glass-preset`、`/vue/plugins/glass-preset`，数据放根入口 |
| 测试 | Vitest + jsdom（React）+ Playwright | 增加 Vue 单元/SSR 测试；Playwright 保留 React 并补 Vue 冒烟 |
| 文档/示例 | 全部从根入口导入 React 组件 | React 示例改用 `/react`；补 Vue 示例/文档与 v1→v2 迁移指南 |

现有 30 个 v1 组件中，除 `Card`、`Form` 继续由我们做纯组合封装外，其余都有 UI SDK 对应实现；`Fieldset` 由 `field` 入口的 `FieldSet` / `FieldLegend` 覆盖。差额主要是 API 形态、`data-*` 属性和少数特性语义，需要在迁移时逐项对齐。

---

## 3. 目标包结构

### 3.1 对外入口（`package.json#exports`）

```jsonc
{
  ".": {
    "types": "./dist/index.d.ts",
    "style": "./dist/index.css",
    "import": "./dist/index.mjs",
    "default": "./dist/index.mjs"
  },
  "./index.css": "./dist/index.css",
  "./theme/*": {
    "types": "./dist/theme/*.d.ts",
    "import": "./dist/theme/*.mjs"
  },
  "./react": {
    "types": "./dist/react/index.d.ts",
    "import": "./dist/react/index.mjs",
    "default": "./dist/react/index.mjs"
  },
  "./react/*": {
    "types": "./dist/react/*.d.ts",
    "import": "./dist/react/*.mjs",
    "default": "./dist/react/*.mjs"
  },
  "./react/plugins/glass-preset": {
    "types": "./dist/react/plugins/glass-preset/index.d.ts",
    "import": "./dist/react/plugins/glass-preset/index.mjs",
    "default": "./dist/react/plugins/glass-preset/index.mjs"
  },
  "./vue": {
    "types": "./dist/vue/index.d.ts",
    "import": "./dist/vue/index.mjs",
    "default": "./dist/vue/index.mjs"
  },
  "./vue/*": {
    "types": "./dist/vue/*.d.ts",
    "import": "./dist/vue/*.mjs",
    "default": "./dist/vue/*.mjs"
  },
  "./vue/plugins/glass-preset": {
    "types": "./dist/vue/plugins/glass-preset/index.d.ts",
    "import": "./dist/vue/plugins/glass-preset/index.mjs",
    "default": "./dist/vue/plugins/glass-preset/index.mjs"
  },
  "./package.json": "./package.json"
}
```

说明：

- 移除 v1 的 `./components/*`、`./composables/*`、`./plugins/*`；组件统一从 `/react/<component>`、`/vue/<component>` 或 `/react`、`/vue` 根入口导入。
- 根 `.` 同时保留 `style` 条件，继续支持 `@import "@xingxingmofashu/ui";` 引入共享 CSS。
- `./react/*`、`./vue/*` 与 UI SDK 的按组件入口对齐，例如：
  - `@xingxingmofashu/ui/react/accordion`
  - `@xingxingmofashu/ui/vue/accordion`
- 入口中重导出 UI SDK 的控制器/工具（如 `createAccordionController`、`createToaster`、`toast`、`useFieldControl` 等），保持与 UI SDK 一致的用法。

### 3.2 根入口放什么

根入口 `@xingxingmofashu/ui` 只允许**框架无关**代码，不得 import `react` / `vue`：

- 主题 recipe：`buttonTheme`、`dialogTheme`、`accordionTheme` 等；以及 `./theme/<component>` 深导入。
- 玻璃预设：`glassPresets` 定义、`GlassPreset` 类型、持久化 key、无闪烁脚本生成函数 `getGlassPresetScript` 等纯数据工具。
- 共享类名/槽位工具：`mergeUI`、`ComponentConfig` 等类型与纯函数。
- 共享图标 SVG path 数据（每个框架适配层负责渲染成组件）。
- 共享常量/类型：`Size`、槽位名、公开主题类型等。
- 表单共享纯逻辑：`Form` 用的校验状态机、错误聚合与消息解析，不依赖 React/Vue。
- 共享 CSS：`dist/index.css`。

示例：

```ts
import { glassPresets, mergeUI, type GlassPreset } from "@xingxingmofashu/ui";
import { buttonTheme } from "@xingxingmofashu/ui/theme/button";
```

### 3.3 源码与产物布局

```text
packages/
  index.ts                   # 根入口：主题/预设/工具/类型的统一导出
  index.css                  # tokens、glass material、@source react/vue 产物
  keyframes.css
  theme/                     # 共享 tailwind-variants recipes
  shared/                    # presets、mergeUI、类型、图标 path、常量
  icons/
  react/
    index.ts
    accordion.tsx
    ...
    plugins/glass-preset/
  vue/
    index.ts
    accordion.ts             # 使用 defineComponent + h() 渲染函数
    ...
    plugins/glass-preset/

dist/
  index.mjs / index.d.ts
  index.css
  theme/*.mjs / *.d.ts
  shared/*
  react/index.mjs / <component>.mjs
  react/plugins/glass-preset/*
  vue/index.mjs / <component>.mjs
  vue/plugins/glass-preset/*
```

构建要点：

- React 入口保留 `"use client"` 边界（含交互的部件文件）。
- Vue 适配层用 TS 渲染函数（`h()`）实现，不引入 SFC/JSX 编译链；这样 `unbuild` 的 `mkdist` 配置最简单，也能直接产出 `.mjs` + `.d.ts`。
- React `jsxImportSource: "react"`；Vue 不需要 JSX 转换。
- 根入口无副作用；`sideEffects` 继续仅声明 `**/*.css`。

### 3.4 依赖与 peer

```jsonc
{
  "dependencies": {
    "cn": "catalog:",
    "tailwind-variants": "catalog:"
  },
  "peerDependencies": {
    "@ui-sdk/core": "0.1.0-beta.26",
    "@ui-sdk/react": "0.1.0-beta.26",
    "@ui-sdk/vue": "0.1.0-beta.26",
    "react": ">=19",
    "react-dom": ">=19",
    "vue": ">=3.5",
    "tailwindcss": ">=4"
  },
  "peerDependenciesMeta": {
    "@ui-sdk/core": { "optional": true },
    "@ui-sdk/react": { "optional": true },
    "@ui-sdk/vue": { "optional": true },
    "react": { "optional": true },
    "react-dom": { "optional": true },
    "vue": { "optional": true }
  }
}
```

- 三个 `@ui-sdk/*` 包都作为**可选 `peerDependencies`** 并精确锁定同一版本，安装命令按框架给出：

  ```bash
  # React
  pnpm add @xingxingmofashu/ui @ui-sdk/core@0.1.0-beta.26 @ui-sdk/react@0.1.0-beta.26 react react-dom

  # Vue
  pnpm add @xingxingmofashu/ui @ui-sdk/core@0.1.0-beta.26 @ui-sdk/vue@0.1.0-beta.26 vue
  ```

- 不把 `@ui-sdk/react`、`@ui-sdk/vue` 放进 `dependencies`：它们各自要求 `react`/`react-dom` 或 `vue` peer，硬依赖会让 npm 7+ / pnpm 为 Vue 用户自动安装 React（或反之），甚至在项目已有另一框架旧版本时触发 peer 冲突；两个适配器都作为可选 peer 也避免消费者再装一份不同版本的 `@ui-sdk/core` 导致 primitive 注册表分裂。
- React 用户不安装 `@ui-sdk/vue`，Vue 用户不安装 `@ui-sdk/react`；可选 peer 避免互相告警。
- 升级 UI SDK 时三包一起升级（peer 版本一起改），并跑完整测试；在 GA 前不使用 `^`。
- 安装 smoke test 用 npm 与 pnpm 分别在干净的 React / Vue 临时项目按上面的命令验证（命令已显式包含同版本 `@ui-sdk/core`）：不会带入另一框架的 peer、`@ui-sdk/core` 只有一份；如包管理器仍有 peer 解析差异，记录并调整安装文档。
- 移除 `@base-ui/react`。
- 文档注明：UI SDK 为 Apache-2.0，本包仍为 MIT，Credits 增加 UI SDK。

---

## 4. 组件 API 设计（部件组合风格）

### 4.1 总原则

1. **导出 UI SDK 的部件名与行为 props**，只加样式与 Liquid Glass 装饰。
   - 例如：`Accordion`、`AccordionItem`、`AccordionHeader`、`AccordionTrigger`、`AccordionPanel`。
   - `Dialog`、`DialogTrigger`、`DialogBackdrop`、`DialogContent`、`DialogTitle`、`DialogDescription`、`DialogClose` 等。
2. **不新增第二套 state 逻辑**：受控/非受控、键盘、焦点、ARIA、`controller`、`details.cancel()` 全部沿用 UI SDK。
3. **默认不包额外 DOM 层**：部件直接渲染 UI SDK 部件（通过其 `render` / 属性合并能力），避免破坏 ARIA 引用、焦点与布局。唯一例外由下文第 5 条的 void / 替换元素规则约束；新增例外必须在组件设计中显式列出并评审。
4. **`data-slot` 归 UI SDK**：UI SDK 会强制保留自己的 `data-slot`（如 `accordion-trigger`）。我们不再用 `data-slot="trigger"` 这种旧命名。
5. **内部装饰槽位**：能承载子节点的部件，玻璃反光、图标等装饰元素使用 `data-ui-slot="..."`，并通过部件自己的 `ui` prop 覆盖，例如 `ui={{ glass: "...", overlay: "..." }}`。`ui` 只覆盖装饰层，不改变主元素。
   - **void / 替换元素的例外**：`Input`、`FieldControl` 等 UI SDK 部件渲染原生 `<input>` 等不能承载子节点的元素，不添加外层包装 DOM，也不提供 `glass` / `overlay` 子槽；玻璃材质直接用主题类与 CSS（背景、边框、`box-shadow`、`backdrop-filter` 等）应用在 SDK 元素上。需要容器级装饰时使用 `InputGroup` 等 SDK 提供的容器部件。若个别组件确需内部装饰层而不得不多包一层，必须在组件设计中显式列出外壳元素及 `className` / `ui` / `render` 的落点并通过评审，不能默认套用。
6. **`className` / `class` 与 `style`**：
   - React：`className` 支持 `ClassValue` 以及 UI SDK 的状态函数 `(state) => ClassValue | undefined`，封装层统一为 `(state) => cn(themeClasses, resolvedClassName(state))`；`style` 同样支持 `CSSProperties` 与 `(state) => CSSProperties | undefined`，按状态合并主题样式。包装层显式覆盖（shadow）这两个字段的类型，不得直接透传函数而不处理。
   - Vue：`class` / `style` 透传并合并到 SDK 部件，保留响应式 class/style 绑定、`$attrs`、scoped slot 与 ref 事件。
7. **自定义元素**：不再做 v1 的 `clear` / `trigger` / `chips` / `chipRemove` 这类 cloneElement 特例；统一使用：
   - React：UI SDK 的 `render` prop；
   - Vue：UI SDK 的 `#render` 插槽（配合 `v-bind="props"`）。
8. **视觉变体**：`size` 等纯视觉 props 保留在受影响的部件上（如 `Button`、`Input`）；集合型组件的尺寸通过根部件 `data-size` 或 CSS 变量向下继承，不引入额外 context。
9. **便利 props 仅限纯视觉**：例如 `Button` 的 `leadingIcon` / `trailingIcon`、`AccordionTrigger` 的可选 `indicator`；行为 props 不重复声明，类型从 SDK 部件派生（`Omit` / `Pick` / `extends`）。
10. **框架一致性**：React 与 Vue 导出同名部件；React 用 SDK React props，Vue 用 SDK Vue props（`v-model`、`@xx-change`、scoped slot）。

### 4.2 示例（React）

```tsx
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";

export function Example() {
  return (
    <Accordion defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>Shipping</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Orders arrive in five to seven days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
```

```tsx
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@xingxingmofashu/ui/react/dialog";
import { Button } from "@xingxingmofashu/ui/react/button";

export function DeleteDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Delete project</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle>Delete project?</DialogTitle>
        <DialogDescription>This action cannot be undone.</DialogDescription>
        <DialogClose render={<Button />}>Cancel</DialogClose>
      </DialogContent>
    </Dialog>
  );
}
```

### 4.3 示例（Vue）

```vue
<script setup lang="ts">
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/vue/accordion";
</script>

<template>
  <Accordion :default-value="['shipping']">
    <AccordionItem value="shipping">
      <AccordionHeader>
        <AccordionTrigger>Shipping</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>Orders arrive in five to seven days.</AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>
```

Vue 侧还保留 UI SDK 原生的 `v-model`、`v-model:open` 等绑定、`@value-change` 等事件、`v-slot="{ state }"` 状态插槽与 `#render` 自定义元素插槽。

### 4.4 哪些东西不再是 API

- 聚合式 props：`items`、`entries`、`title` / `description` / `footer` / `children` 组合式封装（Card 等无行为组件除外）。
- v1 的 `render` 自定义元素特例和 `cloneElement` 行为。
- `ToastProvider` / `useToast` / `createToastManager`：改为 UI SDK 的 `ToastRegion`、`createToaster`、`toast` 等；`Toast` 相关部件从 `/react/toast`、`/vue/toast` 导出。
- 根入口的组件导出。

---

## 5. 组件映射表（v1 → v2）

所有 30 个 v1 组件都列出目标入口与主要部件（以 UI SDK React/Vue 导出为准；实际封装保留 SDK 全部部件和控制器）。

| v1 组件 | v2 入口 / SDK 来源 | 主要导出部件（及说明） |
| --- | --- | --- |
| Accordion | `accordion` | `Accordion`、`AccordionItem`、`AccordionHeader`、`AccordionTrigger`、`AccordionPanel`、`createAccordionController`；保留可选指示器装饰 |
| Alert Dialog | `alert-dialog` | `AlertDialog`、`AlertDialogTrigger`、`AlertDialogBackdrop`、`AlertDialogContent`、`AlertDialogTitle`、`AlertDialogDescription`、`AlertDialogClose`、`AlertDialogShortcut`、`confirm`、`createAlertDialogController`、`createConfirm` |
| Button | `button` | `Button`；保留 `leadingIcon` / `trailingIcon`；获得 SDK 的 pending / async 行为 |
| Card | 自有封装（无 SDK 行为） | `Card` 保留；纯展示组件，不引入行为层 |
| Checkbox | `checkbox` | `Checkbox`、`CheckboxGroup`、`CheckboxIndicator`、`createCheckboxController`、`createCheckboxGroupController` |
| Checkbox Group | `checkbox` | 同上的 `CheckboxGroup` / `CheckboxIndicator`；需验证 v1 parent/nested/indeterminate 语义 |
| Collapsible | `collapsible` | `Collapsible`、`CollapsibleTrigger`、`CollapsiblePanel`、`createCollapsibleController` |
| Combobox | `combobox` | `Combobox`、`ComboboxInput`、`ComboboxContent`、`ComboboxList`、`ComboboxItem`、`ComboboxItemText`、`ComboboxItemIndicator`、`ComboboxChips`、`ComboboxChip`、`ComboboxChipRemove`、`ComboboxClear`、`ComboboxTrigger`、`ComboboxEmpty`、`ComboboxStatus`、`ComboboxGroup`、`ComboboxGroupLabel`、`ComboboxSeparator`、`ComboboxArrow`、`ComboboxLabel`、`ComboboxValue` 等 |
| Dialog | `dialog` | `Dialog`、`DialogTrigger`、`DialogBackdrop`、`DialogViewport`、`DialogContent`、`DialogTitle`、`DialogDescription`、`DialogClose`、`DialogShortcut`、`createDialogController` |
| Drawer | `drawer` | `Drawer`、`DrawerTrigger`、`DrawerBackdrop`、`DrawerContent`、`DrawerTitle`、`DrawerDescription`、`DrawerClose`、`DrawerHandle`、`DrawerOutlet`、`sheetPhysics`、`createDrawerController` |
| Field | `field` | `Field`、`FieldLabel`、`FieldControl`、`FieldDescription`、`FieldError`、`FieldGroup`、`FieldSet`、`FieldLegend`、`useFieldControl` |
| Fieldset | `field` | 收敛到 `FieldSet` / `FieldLegend`；不再单独维护组件 |
| Form | 自有封装（原生 form + SDK Field + 根入口校验纯逻辑） | 保留表单组合封装；校验状态机、错误聚合与消息解析放在根入口共享纯逻辑中，React/Vue 适配层只负责绑定表单事件与 Field |
| Input | `input` | `Input`、`InputGroup`、`InputClear`、`createInputController`；`Input` 的玻璃材质直接应用在原生 `<input>` 上（无 `glass` / `overlay` 子槽），需要容器级装饰或前后附加控件时使用 `InputGroup` |
| Menu | `menu` | `Menu`、`MenuTrigger`、`MenuContent`、`MenuItem`、`MenuGroup`、`MenuGroupLabel`、`MenuSeparator`、`MenuRadioGroup`、`MenuRadioItem`、`MenuCheckboxItem`、`MenuSub`、`MenuSubTrigger`、`MenuSubContent`、`MenuArrow`、`MenuShortcut`、`createMenuController` |
| Number Field | `number-input` | 改名为 `NumberInput` 系列：`NumberInput`、`NumberInputGroup`、`NumberInputControl`、`NumberInputIncrement`、`NumberInputDecrement`、`NumberInputScrubArea`、`NumberInputScrubAreaCursor`、`createNumberInputController` |
| OTP Field | `otp-input` | 改名为 `OTPInput` 系列：`OTPInput`、`OTPInputGroup`、`OTPInputSlot`、`OTPInputSeparator`、`createOTPInputController` |
| Popover | `popover` | `Popover`、`PopoverTrigger`、`PopoverContent`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`、`PopoverArrow`、`PopoverShortcut`、`createPopoverController` |
| Progress | `progress` | `Progress`、`ProgressTrack`、`ProgressIndicator`、`ProgressLabel`、`ProgressValue` |
| Radio Group | `radio` | `RadioGroup`、`Radio`、`RadioIndicator`、`createRadioGroupController` |
| Scroll Area | `scroll-area` | `ScrollArea`、`ScrollAreaViewport`、`ScrollAreaContent`、`ScrollAreaScrollbar`、`ScrollAreaThumb`、`ScrollAreaCorner`、`ScrollAreaScrollToEnd`、`createScrollAreaController` |
| Select | `select` | `Select`、`SelectTrigger`、`SelectValue`、`SelectContent`、`SelectList`、`SelectItem`、`SelectItemText`、`SelectItemIndicator`、`SelectItemIcon`、`SelectGroup`、`SelectGroupLabel`、`SelectLabel`、`SelectSeparator`、`SelectArrow`、`SelectClear`、`SelectEmpty`、`SelectStatus`、`SelectItems` 等 |
| Slider | `slider` | `Slider`、`SliderControl`、`SliderTrack`、`SliderIndicator`、`SliderThumb`、`SliderValue`、`createSliderController` |
| Switch | `switch` | `Switch`、`SwitchThumb`、`createSwitchController` |
| Tabs | `tabs` | `Tabs`、`TabsList`、`TabsTab`、`TabsPanel`、`TabsIndicator`、`TabsTabIcon`、`createTabsController` |
| Toast | `toast` | `ToastRegion`、`Toast`、`ToastTitle`、`ToastDescription`、`ToastAction`、`ToastClose`、`ToastProgress`、`createToaster`、`toast` |
| Toggle | `toggle` | `Toggle`、`ToggleGroup`、`ToggleIcon`、`createToggleController`、`createToggleGroupController` |
| Toggle Group | `toggle` | 合并到 `toggle` 入口的 `ToggleGroup`；不再单独拆包/拆文件 |
| Toolbar | `toolbar` | `Toolbar`、`ToolbarButton`、`ToolbarGroup`、`ToolbarInput`、`ToolbarLink`、`ToolbarSeparator`、`createToolbarController` |
| Tooltip | `tooltip` | `Tooltip`、`TooltipTrigger`、`TooltipContent`、`TooltipArrow`、`TooltipShortcut`、`createTooltipController` |

补充：

- 名称对齐 UI SDK：`NumberField → NumberInput`、`OTPField → OTPInput`。v2 为破坏性大版本，不保留旧名别名；在迁移指南里列出替换表。
- UI SDK 有但 v1 没有的组件（Calendar、Date Picker、Color Picker、Command、Tree 等）后续可直接按同一模式新增，不需要再动架构。
- 每个组件按需导出全部相关控制器与类型；类型从 SDK 派生，不手写第二份 prop 类型。

---

## 6. 主题与样式迁移

### 6.1 保持不变

- `--ui-*` token 体系与 light 默认、显式 `.dark` / `[data-theme]` / `.light` 嵌套规则。
- `.ui-glass`、`.ui-glass-overlay`、`.ui-glass-inner`、`.ui-glass-highlight`、`.ui-glass-rim`、`.ui-glass-chip` 材质类。
- `glassPreset` 的 `data-glass="thin | soft | regular | thick"` 语义与 CSS 变量覆盖方式。
- `tailwind-variants` 静态 `tv()` recipe 与 `cn` 合并策略。
- Tailwind 4 通过 `@source "./**/*.mjs"` 扫描发布产物，消费者只 import 一个样式入口。

### 6.2 必须调整

- **data attribute 审计**：v1 recipe 里 Base UI 专属选择器要逐项替换为 UI SDK 属性/CSS 变量，例如：
  - 状态属性：`data-open` / `data-closed` / `data-disabled` / `data-highlighted` / `data-selected` / `data-pressed` / `data-checked` / `data-starting-style` / `data-ending-style`
  - 方向/定位：`data-side`、`data-align`、`data-orientation` 等以 UI SDK 文档为准
  - CSS 变量：`--anchor-width`、`--available-height`、`--accordion-panel-height`、`--transform-origin`
  - 删除 Base UI 特有的 `data-[popup-open]` 等写法。
- **`data-slot` 规则**：主元素保留 UI SDK 的 `data-slot`；装饰元素用 `data-ui-slot`；`ui` 只覆盖装饰槽位。测试与文档同步更新。
- **自定义元素方式**：由 cloneElement 改为 SDK 的 `render` / `#render`，主题不得假设子元素 DOM 结构固定。
- **弹层样式**：UI SDK 的 `@ui-sdk/core/layer.css` 与 `@ui-sdk/core/web.css` 已由 `packages/core/src/index.css` 统一导入，用户只需在 Tailwind 后导入 `@xingxingmofashu/ui`。
- **SSR 细节**：UI SDK 的 `hiddenUntilFound` 在 React SSR 输出 `hidden=""`，Vue SSR 输出 `hidden="until-found"`，文档与 SSR 测试按框架分别覆盖。

### 6.3 消费者样式入口

```css
@import "tailwindcss";
@import "@xingxingmofashu/ui";
```

（`@import "@xingxingmofashu/ui"` 同时保留 `style` 条件解析到共享 CSS；也可以写 `@xingxingmofashu/ui/index.css`。）

---

## 7. 插件（glass-preset）

- 根入口导出共享数据：`glassPresets`、`GlassPreset` 类型、storage key、`getGlassPresetScript(options)`（生成无闪烁内联脚本源码）。
- React：`@xingxingmofashu/ui/react/plugins/glass-preset`
  - `GlassPresetProvider`、`GlassPresetScope`、`GlassPresetScript`（用共享脚本源码渲染 `<script>`）、`useGlassPreset`。
- Vue：`@xingxingmofashu/ui/vue/plugins/glass-preset`
  - `GlassPresetProvider`、`GlassPresetScope`、`useGlassPreset`、`GlassPresetScript`（渲染函数返回 `<script>`，SSR/CSR 通用，同样使用共享脚本源码）；Nuxt 等需要向 `<head>` 注入脚本字符串的场景使用根入口的 `getGlassPresetScript`，插件不再提供多种返回形态；
  - 预留 `@xingxingmofashu/ui/vue/nuxt`（Nuxt module）作为可选后续项。
- 两套实现共享同一份预设数据与 CSS 变量，行为测试使用同一组断言（设置 `data-glass`、持久化、无闪烁脚本、SSR 输出）。

---

## 8. 工程化

### 8.1 构建与类型

- `unbuild` + `mkdist`：
  - React：JSX automatic，`jsxImportSource: "react"`；
  - Vue：TS 渲染函数，无需 JSX/SFC 转换；
  - `declaration: true`，`addRelativeDeclarationExtensions: true`；
  - 生成 `dist/index.mjs`、`dist/theme/*`、`dist/react/*`、`dist/vue/*`、`dist/index.css`。
- 类型检查拆分：
  - `typecheck:react`：`tsc --noEmit -p tsconfig.react.json`；
  - `typecheck:vue`：`vue-tsc --noEmit -p tsconfig.vue.json`；
  - 总 `pnpm typecheck` 同时执行两者；为 Vue 增加 `vue`、`vue-tsc`、`@vue/test-utils` devDependencies。
- `"use client"`：只加在 React 交互部件上；根共享层与纯展示组件保持 server-safe。
- 发布产物 smoke test：用 npm 与 pnpm 分别在干净的 React / Vue 临时项目按安装命令安装（React 含 `@ui-sdk/core` + `@ui-sdk/react`，Vue 含 `@ui-sdk/core` + `@ui-sdk/vue`），校验不会带入另一框架的 peer、`@ui-sdk/core` 只有一份，并分别导入 `.`、`/react`、`/vue`、`/react/accordion`、`/vue/accordion`、CSS 与插件入口，校验类型与 ESM 导出。

### 8.2 测试

- 保留 Vitest + jsdom；拆成 React / Vue 两套测试配置（或 Vitest projects）：
  - React：`@testing-library/react` + `@testing-library/user-event` + axe；
  - Vue：`@vue/test-utils` + `vue` + 必要时的 `@vue/server-renderer`。
- 测试职责重新划分：
  - 行为（键盘、焦点、ARIA）主要由 UI SDK 保证；我们重点测：主题类名合并、状态函数形式的 `className` / `style`、void / 替换元素部件的 CSS 玻璃材质、`ui` 装饰槽、`data-slot` / 状态属性透传、props/事件/控制器透传、SSR、`render` / `#render` 自定义元素、插件。
  - 每个部件至少在 React 与 Vue 各有一条结构/样式测试；关键弹层与表单保留交互 + a11y 测试。
- 现有约 12k 行 React 测试：按组件迁移时改写，不原样保留 Base UI 语义断言。
- Playwright e2e：
  - React playground 更新为 `/react` 入口，原有三浏览器/axe/RTL/theme 用例继续跑；
  - 新增一个最小 Vue 示例页（或独立 fixture）覆盖至少 Dialog/Select/Accordion/Field 的交互与 a11y 冒烟。

### 8.3 CI / 脚本

- 新增脚本：`test:react`、`test:vue`、`typecheck:react`、`typecheck:vue`；`pnpm test`、`pnpm typecheck` 聚合两者。
- CI 增加 Vue 类型检查与 Vue 测试；构建后跑 exports smoke test。
- 发布前检查：`lint`、`typecheck`、`test`、`build`、`docs:typecheck`、`docs:build`、`playground:typecheck`、`playground:build`、`test:e2e`、starter build/lint。

---

## 9. 文档、playground、starter、skill

- **组件文档**：全部改为部件组合写法；
  - React 示例使用 `@xingxingmofashu/ui/react/...`；
  - 每个组件补充 Vue 示例（`.vue`）与导入路径；
  - 安装指南按框架列出 peer 安装命令：React 安装 `@ui-sdk/core` + `@ui-sdk/react`，Vue 安装 `@ui-sdk/core` + `@ui-sdk/vue`，版本与当前 v2 锁定版本一致；
  - `Usage` 按部件/特性组织；API 参考逐部件列 Props；补充 UI SDK 状态属性表与 `data-slot` 说明；
  - 增加 v1 → v2 迁移指南（入口、名称、聚合 props → parts、自定义元素、Toast、CSS layer）。
- **文档路由**：现有 `/docs/{lang}/components/<component>` 保持，增加 React/Vue 标签页或同页双框架示例；实时示例继续跑 React，Vue 示例先以真实测试过的静态代码块呈现（后续可考虑 Vue 实时预览）。
- **playground**：React REPL 导入改为 `/react`；`playground` 中示例/预设/白名单同步；欢迎模板与自动补全更新。
- **starter**：React 模板改用 `/react` 导入与新的 CSS 入口；可选后续加 Vue starter。
- **skill**：`skills/xingxingmofashu-ui` 增加 `/react`、`/vue` 入口、部件组合、UI SDK 关系与迁移说明，重写 references。
- **README/AGENTS/memory**：更新项目描述、入口、命令、组件表、底层依赖和发布流程。

---

## 10. 分阶段路线图

### 阶段 0：基线与锁定

- 从 `main` 切 v2 开发分支；保留 `v1.1.0` tag/分支用于 v1 修复。
- 锁定 `@ui-sdk/core|react|vue` 版本；记录 UI SDK 能力矩阵与差异清单（见第 11 节）。
- 定义共享主题契约（recipe 命名、`ui` 装饰槽、图标数据格式）。

**验收**：方案评审通过；依赖版本与分支策略确定。

### 阶段 1：基础设施 + 垂直切片

- 完成 `package.json#exports`、unbuild 双入口构建、tsconfig React/Vue、Vitest React/Vue、CSS 入口与 `@source`、依赖与 peer 配置。
- 根入口共享层（主题、预设、工具、类型）先落地。
- 选 3 个试点组件跑通完整链路：`Button`（简单）、`Dialog`（弹层/动画/焦点）、`Accordion`（多部件/集合/指示器）。
- 为试点组件补齐 React + Vue 测试、SSR 测试、exports smoke test。

**验收**：`pnpm build` 产出完整 dist；`typecheck`（含 vue-tsc）、`test:react`、`test:vue`、exports smoke 通过；可在示例应用中以 `/react`、`/vue` 正常渲染三种组件。

### 阶段 2：主题体系与封装工具

- 审计所有 `packages/theme/*.ts`，替换 Base UI data 选择器为 UI SDK 属性/CSS 变量。
- 建立 React/Vue 两个轻量部件封装辅助函数（合并 className/class 与状态函数、转发 attrs/ref/slots、注入玻璃装饰层、处理 `ui` 装饰槽）与共享类型。
- 落地 void / 替换元素规则：`Input`、`FieldControl` 直接用 CSS 玻璃材质，不提供 `glass` / `overlay` 子槽；需要装饰容器时走 `InputGroup` 等 SDK 容器部件。
- 校验 data-slot / data-ui-slot / ui 规则在测试与文档中的一致性。

**验收**：主题 recipe 零 Base UI 依赖；试点组件在明暗主题、RTL、reduced motion 下视觉一致；状态函数形式的 `className` / `style` 与 void 元素 CSS 玻璃材质有测试覆盖。

### 阶段 3：组件分批迁移

每批同时完成 React + Vue 封装、测试、en/zh 文档与示例、skill 引用。

1. **表单与基础控件**：Card、Input、Field/Fieldset、Form、Toggle/ToggleGroup、Switch、Checkbox/CheckboxGroup、Radio、Progress、Slider。
2. **弹层与选择器**：Dialog、AlertDialog、Popover、Tooltip、Menu、Select、Combobox、Drawer、Toast。
3. **集合与复杂控件**：Accordion、Collapsible、Tabs、Toolbar、ScrollArea、NumberInput、OTPInput。
4. **插件与收尾**：glass-preset 双框架实现、图标共享、迁移指南。

**验收**：每批 `lint` / `typecheck` / 双框架测试 / 文档构建通过；该批组件在 playground/e2e 中回归通过。

### 阶段 4：清理、文档与发布

- 删除 Base UI 相关代码、旧 `components/`、`composables/` 与未使用图标/主题。
- 更新 docs 路由/示例、playground、starter、skill、README、AGENTS、CI。
- 补齐 v2 迁移指南（中英文），列出所有破坏性变更与 before/after 示例。
- 全量验证：`lint`、`typecheck:react`、`typecheck:vue`、`test:react`、`test:vue`、`build`、exports smoke、`docs:typecheck`、`docs:build`、`playground:typecheck`、`playground:build`、`test:e2e`、starter build/lint。
- 发布 `v2.0.0`（release-it + GitHub Release）；发布后校验 npm 包 exports 与安装体验。

---

## 11. 风险与需要重点验证的差异

| 风险/差异 | 说明 | 应对 |
| --- | --- | --- |
| UI SDK beta API 变化 | `0.1.0-beta.26`，CLI/类型/属性可能变动 | 精确锁版本；适配层隔离；升级时三包同步升级并跑全量测试 |
| 行为语义变化 | 从 Base UI 换成 UI SDK，焦点、弹层、键盘细节不同 | 以 UI SDK 文档为准；试点阶段先验证 Dialog/Accordion；保留 e2e + axe |
| CheckboxGroup 语义 | v1 parent/nested/indeterminate 与 SDK `CheckboxGroup` 能力需逐项验证 | 阶段 3 前做差异表；不足处改用 `@ui-sdk/core` 扩展而非补丁式绕过 |
| Combobox / Select API | 部件多、v1 有 entries/自定义 chips 等 | v2 明确改为 parts + `render`/`#render`，迁移指南给完整 before/after |
| Drawer 能力 | snap points / gesture / handle 与 SDK `sheetPhysics` 对齐 | 先做功能矩阵，缺少的能力评估是否基于 core 扩展 |
| NumberInput / OTPInput | 命名变化 + 格式化、scrub、paste 行为差异 | 名称对齐 + 行为测试覆盖，文档提供迁移示例 |
| Toast | v1 `ToastProvider/useToast/createToastManager` 无直接对应 | 改用 `createToaster` + `toast` + `ToastRegion`，迁移指南单列 |
| Card / Form | 无 SDK 对应行为组件（`Fieldset` 已由 `field` 的 `FieldSet` / `FieldLegend` 覆盖） | `Card` 保持纯展示封装；`Form` 使用原生 form + SDK Field，校验状态机、错误聚合与消息解析放根入口共享纯逻辑，React/Vue 适配层分别绑定事件 |
| 样式属性差异 | Base UI `data-*` 选择器不通用 | 阶段 2 全量主题审计 + 状态属性测试；同步覆盖状态函数形式的 `className` / `style` |
| void / 替换元素装饰 | `Input`、`FieldControl` 等不能承载子装饰节点 | 直接用 CSS 玻璃材质应用在 SDK 元素上，不提供 `glass` / `overlay` 子槽；需要装饰容器时使用 `InputGroup`，确需额外外壳的组件单独评审 |
| `data-slot` 约定变化 | UI SDK 强制保留自己的 `data-slot` | 文档/测试明确：主元素 data-slot 归 SDK，装饰层 data-ui-slot |
| CSS layer / CSP | `layer.css` 已内置在包样式入口；无 `unsafe-inline` 时需 nonce | 文档写清 CSS 入口顺序；补充 CSP nonce 指南 |
| SSR 差异 | React/Vue 对 `hiddenUntilFound` 输出不同 | 分别写 SSR 测试并写入文档 |
| 体积与 tree-shaking | 根入口不得带入 React/Vue；双入口不能互相污染 | 根入口零框架依赖；exports smoke + 打包体积检查 |
| 发布与双框架 peer | 同包同时支持 React/Vue；`@ui-sdk/react` / `@ui-sdk/vue` 强制依赖会带入另一框架的必选 peer | 三个 `@ui-sdk/*` 包都作为可选 peer 并精确锁版本；文档按框架给安装命令；npm/pnpm 双安装 smoke 校验不会自动带入另一框架、core 仅一份 |

---

## 12. 破坏性变更检查清单（面向用户）

- [ ] 安装：按框架额外安装同版本的 `@ui-sdk/core` 与 `@ui-sdk/react` 或 `@ui-sdk/vue`（均为可选 peer）。
- [ ] 导入路径：`@xingxingmofashu/ui` 组件导出移除；React 改用 `@xingxingmofashu/ui/react`，Vue 使用 `@xingxingmofashu/ui/vue`。
- [ ] 组件改为 parts 组合：不再有 `items` / `title` / `footer` / `entries` 等聚合 props。
- [ ] 名称变化：`NumberField → NumberInput`、`OTPField → OTPInput`、`Fieldset → FieldSet`（来自 `field`）、`ToggleGroup` 从 `toggle` 导出、`ScrollArea` 部件拆分。
- [ ] 自定义元素：改用 `render`（React）或 `#render`（Vue）插槽。
- [ ] Toast：`ToastProvider` / `useToast` / `createToastManager` 替换为 UI SDK toaster API。
- [ ] 插件入口：`./plugins/glass-preset` → `/react/plugins/glass-preset` 或 `/vue/plugins/glass-preset`。
- [ ] CSS 入口：Tailwind 后导入 `@import "@xingxingmofashu/ui";`（已内置 UI SDK 样式）。
- [ ] 主题扩展：`data-slot` 主元素命名改为 UI SDK 规则；装饰槽使用 `data-ui-slot` 与 `ui`；`Input` 等 void / 替换元素直接应用 CSS 玻璃材质，不提供 `glass` / `overlay` 子槽。
- [ ] 深导入：`./components/*`、`./composables/*` 替换为 `/react/<component>`、`/vue/<component>` 与共享 `./theme/*`。
