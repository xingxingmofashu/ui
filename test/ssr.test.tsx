import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  Accordion,
  AlertDialog,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Collapsible,
  Dialog,
  Drawer,
  Field,
  Fieldset,
  Form,
  Input,
  Menu,
  NumberField,
  OTPField,
  Popover,
  Progress,
  RadioGroup,
  ScrollArea,
  Select,
  Slider,
  Switch,
  Tabs,
  Toast,
  ToastProvider,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
} from "../src";
import {
  GlassPresetProvider,
  GlassPresetScope,
  GlassPresetScript,
} from "../src/plugins/glass-preset";

const cases: Array<[name: string, render: () => React.ReactElement]> = [
  [
    "Accordion",
    () => <Accordion items={[{ value: "a", title: "A", content: "Body" }]} />,
  ],
  [
    "AlertDialog",
    () => <AlertDialog title="Delete?" description="This cannot be undone." />,
  ],
  ["Button", () => <Button>Continue</Button>],
  ["Card", () => <Card title="Title">Body</Card>],
  [
    "Checkbox",
    () => <Checkbox label="Updates" description="Get release emails." />,
  ],
  [
    "CheckboxGroup",
    () => (
      <CheckboxGroup
        label="Channels"
        items={[{ value: "a", label: "Alpha" }]}
      />
    ),
  ],
  [
    "Combobox",
    () => (
      <Combobox
        clear={<button type="button" aria-label="Clear" />}
        trigger={<button type="button" aria-label="Open list" />}
        label="Fruit"
        items={[{ value: "apple", label: "Apple" }]}
        defaultValue="apple"
      />
    ),
  ],
  [
    "Collapsible",
    () => <Collapsible trigger={<button type="button" aria-label="Details" />}>Body</Collapsible>,
  ],
  [
    "Dialog",
    () => <Dialog title="Settings" description="Workspace settings." />,
  ],
  [
    "Drawer",
    () => <Drawer title="Settings" description="Workspace settings." />,
  ],
  [
    "Field",
    () => (
      <Field label="Email" description="Account notices.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
    ),
  ],
  [
    "Fieldset",
    () => (
      <Fieldset legend="Billing">
        <Field label="Company">
          <Input placeholder="Acme" />
        </Field>
      </Fieldset>
    ),
  ],
  [
    "Form",
    () => (
      <Form>
        <Field label="Email">
          <Input type="email" />
        </Field>
        <Button type="submit">Save</Button>
      </Form>
    ),
  ],
  ["Input", () => <Input aria-label="Search" placeholder="Search" />],
  [
    "Menu",
    () => (
      <Menu
        trigger={<Button>Open menu</Button>}
        items={[{ value: "rename", label: "Rename" }]}
      />
    ),
  ],
  ["NumberField", () => <NumberField aria-label="Quantity" defaultValue={1} />],
  ["OTPField", () => <OTPField length={4} />],
  [
    "Popover",
    () => (
      <Popover trigger={<Button>Open settings</Button>} title="Settings">
        <p>Content</p>
      </Popover>
    ),
  ],
  ["Progress", () => <Progress label="Exporting" value={64} />],
  [
    "RadioGroup",
    () => (
      <RadioGroup label="Plan" items={[{ value: "pro", label: "Pro" }]} />
    ),
  ],
  [
    "ScrollArea",
    () => (
      <ScrollArea aria-label="Activity">
        <p>Content</p>
      </ScrollArea>
    ),
  ],
  [
    "Select",
    () => (
      <Select
        label="Fruit"
        items={[{ value: "apple", label: "Apple" }]}
        defaultValue="apple"
      />
    ),
  ],
  ["Slider", () => <Slider aria-label="Volume" defaultValue={40} />],
  [
    "Switch",
    () => <Switch label="Notifications" description="Weekly summary." />,
  ],
  [
    "Tabs",
    () => (
      <Tabs
        aria-label="Settings"
        items={[{ value: "profile", label: "Profile", content: "Profile" }]}
      />
    ),
  ],
  [
    "Toast",
    () => (
      <ToastProvider>
        <Toast />
      </ToastProvider>
    ),
  ],
  ["Toggle", () => <Toggle label="Bold" />],
  [
    "ToggleGroup",
    () => (
      <ToggleGroup
        aria-label="View"
        items={[
          { value: "grid", label: "Grid" },
          { value: "list", label: "List" },
        ]}
      />
    ),
  ],
  [
    "Toolbar",
    () => (
      <Toolbar
        aria-label="Actions"
        items={[{ label: "Undo", onClick: () => {} }]}
      />
    ),
  ],
  [
    "Tooltip",
    () => <Tooltip trigger={<Button>Save</Button>}>Save changes</Tooltip>,
  ],
  [
    "GlassPresetProvider",
    () => (
      <GlassPresetProvider defaultPreset="thin">
        <GlassPresetScope preset="thick">
          <span>Content</span>
        </GlassPresetScope>
      </GlassPresetProvider>
    ),
  ],
  [
    "GlassPresetScript",
    () => <GlassPresetScript storageKey="app-glass" />,
  ],
];

describe("server rendering", () => {
  it.each(cases)("renders %s without browser globals", (_, render) => {
    // Portal-based overlays render nothing until opened on the client, but
    // rendering them on the server must not touch window or document.
    expect(() => renderToString(render())).not.toThrow();
  });

  it("emits markup for interactive controls", () => {
    expect(renderToString(<Button>Continue</Button>)).toContain("Continue");
    expect(
      renderToString(<Switch label="Notifications" description="Weekly summary." />),
    ).toContain("Notifications");
  });
});
