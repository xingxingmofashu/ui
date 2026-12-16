import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { Combobox } from "../../src/components/combobox";
import { Fieldset } from "../../src/components/fieldset";
import theme from "../../src/theme/combobox";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

const grouped = [
  {
    label: "Fruits",
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    items: [
      { value: "carrot", label: "Carrot" },
      { value: "kale", label: "Kale" },
    ],
  },
];

function getRoot(input: HTMLElement) {
  const root = input.closest<HTMLElement>('[data-slot="root"]');

  if (!root) {
    throw new Error("Combobox root was not rendered.");
  }

  return root;
}

function getSlot(element: Element, slot: string) {
  const node = element.querySelector<HTMLElement>(`[data-slot="${slot}"]`);

  if (!node) {
    throw new Error(`Combobox slot "${slot}" was not rendered.`);
  }

  return node;
}

function ControlledMultipleCombobox() {
  const [value, setValue] = useState<string[]>(["typescript"]);

  return (
    <>
      <Combobox
        multiple
        label="Languages"
        items={[
          { value: "typescript", label: "TypeScript" },
          { value: "python", label: "Python" },
          { value: "rust", label: "Rust" },
        ]}
        clear={<button type="button" aria-label="Clear" />}
        trigger={<button type="button" aria-label="Open list" />}
        chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
        value={value}
        onValueChange={setValue}
      />
      <output data-testid="value">{value.join(",")}</output>
    </>
  );
}

function ControlledCombobox() {
  const [value, setValue] = useState<string | null>("apple");

  return (
    <>
      <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
        label="Fruit"
        description="Choose the fruit for the next delivery."
        items={fruits}
        value={value}
        onValueChange={setValue}
        placeholder="Pick a fruit"
      />
      <output data-testid="value">{value ?? "none"}</output>
    </>
  );
}

describe("Combobox", () => {
  describe("accessible names", () => {
    it("associates a label and description", () => {
      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          description="Choose the fruit for the next delivery."
          items={fruits}
          placeholder="Pick a fruit"
        />,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toHaveAttribute("placeholder", "Pick a fruit");
      expect(input).toHaveAccessibleDescription(
        "Choose the fruit for the next delivery.",
      );
    });

    it("supports aria-label and aria-describedby without a visible label", () => {
      render(
        <>
          <span id="fruit-help">Start typing to filter.</span>
          <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
            aria-label="Fruit"
            aria-describedby="fruit-help"
            items={fruits}
          />
        </>,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toHaveAccessibleDescription("Start typing to filter.");
    });

    it("supports aria-labelledby", () => {
      render(
        <>
          <span id="fruit-label">Fruit</span>
          <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} aria-labelledby="fruit-label" items={fruits} />
        </>,
      );

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toBeInTheDocument();
    });

    it("labels the clear and trigger buttons", () => {
      render(
        <Combobox
          label="Fruit"
          items={fruits}
          defaultValue="apple"
          clear={<button type="button" aria-label="Clear fruit" />}
          trigger={<button type="button" aria-label="Show fruit options" />}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Clear fruit" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Show fruit options" }),
      ).toBeInTheDocument();
    });
  });

  describe("structure", () => {
    it("renders the root, label, control, glass, overlay, input, and buttons", () => {
      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          description="Pick one."
          items={fruits}
          defaultValue="apple"
        />,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });
      const root = getRoot(input);

      expect(root).toHaveAttribute("data-slot", "root");
      expect(getSlot(root, "label")).toHaveTextContent("Fruit");
      expect(getSlot(root, "control")).toHaveAttribute(
        "data-slot",
        "control",
      );
      expect(getSlot(root, "glass")).toHaveAttribute("aria-hidden", "true");
      expect(getSlot(root, "overlay")).toHaveAttribute("aria-hidden", "true");
      expect(getSlot(root, "description")).toHaveTextContent("Pick one.");
      expect(input).toHaveAttribute("data-slot", "input");
      expect(getSlot(root, "clear")).toHaveAttribute("data-slot", "clear");
      expect(getSlot(root, "trigger")).toHaveAttribute("data-slot", "trigger");
      expect(getSlot(root, "trigger")).toHaveAttribute(
        "aria-label",
        "Open list",
      );
    });

    it("renders default clear and trigger buttons when omitted", () => {
      const { container } = render(
        <Combobox label="Fruit" items={fruits} defaultValue="apple" />,
      );
      const clear = container.querySelector('[data-slot="clear"]');
      const trigger = container.querySelector('[data-slot="trigger"]');

      expect(clear).toBeInstanceOf(HTMLButtonElement);
      expect(clear).toHaveAttribute("aria-label", "Clear selection");
      expect(clear?.querySelector("svg")).not.toBeNull();
      expect(trigger).toBeInstanceOf(HTMLButtonElement);
      expect(trigger).toHaveAttribute("aria-label", "Open popup");
      expect(trigger?.querySelector("svg")).not.toBeNull();
    });

    it("forwards refs to the root element", () => {
      const ref = createRef<HTMLDivElement>();

      render(<Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} ref={ref} label="Fruit" items={fruits} />);

      expect(ref.current).toHaveAttribute("data-slot", "root");
    });
  });

  describe("value management", () => {
    it("shows the default selected label in the input", () => {
      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} defaultValue="banana" />,
      );

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toHaveValue("Banana");
    });

    it("supports controlled values", async () => {
      const user = userEvent.setup();

      render(<ControlledCombobox />);

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toHaveValue("Apple");
      expect(screen.getByTestId("value")).toHaveTextContent("apple");

      await user.click(input);

      await user.click(screen.getByRole("option", { name: "Banana" }));

      expect(input).toHaveValue("Banana");
      expect(screen.getByTestId("value")).toHaveTextContent("banana");
    });

    it("opens, selects an option, and notifies onValueChange", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={fruits}
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Fruit" }));

      const listbox = screen.getByRole("listbox");

      expect(within(listbox).getAllByRole("option")).toHaveLength(3);

      await user.click(screen.getByRole("option", { name: "Cherry" }));

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toHaveValue("Cherry");
      expect(onValueChange).toHaveBeenCalledWith(
        "cherry",
        expect.any(Object),
      );
    });

    it("clears the selection and query with the clear button", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={fruits}
          defaultValue="apple"
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Clear" }));

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toHaveValue("");
      expect(onValueChange).toHaveBeenLastCalledWith(
        null,
        expect.objectContaining({ reason: "clear-press" }),
      );
    });

    it("filters options as the user types", async () => {
      const user = userEvent.setup();

      render(<Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} />);

      const input = screen.getByRole("combobox", { name: "Fruit" });

      await user.click(input);
      await user.type(input, "ban");

      expect(
        screen.getByRole("option", { name: "Banana" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Apple" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Cherry" }),
      ).not.toBeInTheDocument();
    });

    it("shows the empty message when no option matches", async () => {
      const user = userEvent.setup();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={fruits}
          empty="No matching fruit."
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Fruit" }));
      await user.type(
        screen.getByRole("combobox", { name: "Fruit" }),
        "zzz",
      );

      expect(screen.getByText("No matching fruit.")).toBeInTheDocument();
    });

    it("keeps the empty status mounted without children while options match", async () => {
      const user = userEvent.setup();

      render(
        <Combobox
          label="Fruit"
          items={fruits}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Fruit" }));

      const status = screen.getByRole("status");

      expect(status).toBeEmptyDOMElement();
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("renders grouped items and filters them", async () => {
      const user = userEvent.setup();

      render(<Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Produce" items={grouped} />);

      const input = screen.getByRole("combobox", { name: "Produce" });

      await user.click(input);
      await user.type(input, "car");

      expect(screen.getByText("Vegetables")).toBeInTheDocument();
      expect(
        screen.getByRole("option", { name: "Carrot" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Apple" }),
      ).not.toBeInTheDocument();
    });

    it("supports keyboard navigation and selection", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={fruits}
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Fruit" }));
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{Enter}");

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toHaveValue("Apple");
      expect(onValueChange).toHaveBeenCalledWith(
        "apple",
        expect.any(Object),
      );
    });

    it("submits the selected value through a named form field", () => {
      render(
        <form data-testid="form">
          <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
            label="Fruit"
            items={fruits}
            defaultValue="banana"
            name="fruit"
          />
        </form>,
      );

      const form = screen.getByTestId("form") as HTMLFormElement;

      expect(new FormData(form).get("fruit")).toBe("banana");
    });

    it("supports disabled options", async () => {
      const user = userEvent.setup();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={[
            ...fruits,
            { value: "durian", label: "Durian", disabled: true },
          ]}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Fruit" }));

      const option = screen.getByRole("option", { name: "Durian" });

      expect(option).toHaveAttribute("aria-disabled", "true");
      await user.click(option);

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toHaveValue("");
    });
  });


  describe("multiple selection", () => {
    const languages = [
      { value: "typescript", label: "TypeScript" },
      { value: "python", label: "Python" },
      { value: "rust", label: "Rust" },
    ];

    it("renders selected chips and removes a chip with its button", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { container } = render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chips={<div aria-label="Selected languages" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          placeholder="Search languages..."
          defaultValue={["typescript"]}
          onValueChange={onValueChange}
        />,
      );

      const input = screen.getByRole("combobox", { name: "Languages" });
      const chips = container.querySelector('[data-slot="chips"]');
      const chip = container.querySelector('[data-slot="chip"]');

      expect(chips).toHaveAttribute("aria-label", "Selected languages");
      expect(chip).toHaveAttribute("aria-label", "TypeScript");
      expect(chip?.textContent).toContain("TypeScript");
      expect(input).not.toHaveAttribute("placeholder");

      await user.click(
        screen.getByRole("button", { name: "Remove TypeScript" }),
      );

      expect(onValueChange).toHaveBeenLastCalledWith(
        [],
        expect.any(Object),
      );
      expect(container.querySelector('[data-slot="chip"]')).toBeNull();
      expect(input).toBeInTheDocument();
    });

    it("adds chips for multiple selections", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { container } = render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Languages" }));
      await user.click(screen.getByRole("option", { name: "TypeScript" }));

      expect(onValueChange).toHaveBeenLastCalledWith(
        ["typescript"],
        expect.any(Object),
      );

      await user.click(screen.getByRole("option", { name: "Python" }));

      expect(onValueChange).toHaveBeenLastCalledWith(
        ["typescript", "python"],
        expect.any(Object),
      );
      const chips = Array.from(
        container.querySelectorAll('[data-slot="chip"]'),
      );

      expect(chips.map((chip) => chip.textContent)).toEqual([
        "TypeScript",
        "Python",
      ]);
      expect(
        screen.getByRole("button", { name: "Remove Python" }),
      ).toBeInTheDocument();
    });

    it("renders the default chip remove button when chipRemove is omitted", () => {
      const { container } = render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          defaultValue={["typescript"]}
        />,
      );
      const remove = container.querySelector('[data-slot="chip-remove"]');

      expect(remove).toBeInstanceOf(HTMLButtonElement);
      expect(remove).toHaveAttribute("aria-label", "Remove TypeScript");
      expect(remove?.querySelector("svg")).not.toBeNull();
    });

    it("supports controlled multiple values", async () => {
      const user = userEvent.setup();

      render(<ControlledMultipleCombobox />);

      expect(screen.getByTestId("value")).toHaveTextContent("typescript");

      await user.click(screen.getByRole("combobox", { name: "Languages" }));
      await user.click(screen.getByRole("option", { name: "Rust" }));

      expect(screen.getByTestId("value")).toHaveTextContent(
        "typescript,rust",
      );
      expect(
        screen.getByRole("button", { name: "Remove Rust" }),
      ).toBeInTheDocument();
    });

    it("clears all chips and query with the clear button", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();

      render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          defaultValue={["typescript", "python"]}
          onValueChange={onValueChange}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Clear" }));

      expect(onValueChange).toHaveBeenLastCalledWith(
        [],
        expect.objectContaining({ reason: "clear-press" }),
      );
    });

    it("filters options while chips remain visible", async () => {
      const user = userEvent.setup();
      const { container } = render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          defaultValue={["typescript"]}
        />,
      );

      const input = screen.getByRole("combobox", { name: "Languages" });

      await user.click(input);
      await user.type(input, "ru");

      expect(
        screen.getByRole("option", { name: "Rust" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("option", { name: "Python" }),
      ).not.toBeInTheDocument();
      expect(container.querySelector('[data-slot="chip"]')).toHaveAttribute(
        "aria-label",
        "TypeScript",
      );
    });

    it("supports mixed flat options and labelled groups", async () => {
      const user = userEvent.setup();

      render(
        <Combobox
          label="Produce"
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          items={[
            { value: "apple", label: "Apple" },
            {
              label: "Vegetables",
              items: [
                { value: "carrot", label: "Carrot" },
                { value: "kale", label: "Kale" },
              ],
            },
          ]}
        />,
      );

      await user.click(screen.getByRole("combobox", { name: "Produce" }));

      expect(
        screen.getByRole("option", { name: "Apple" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Vegetables")).toBeInTheDocument();
      expect(
        screen.getByRole("option", { name: "Carrot" }),
      ).toBeInTheDocument();
    });

    it("renders multiple mode with placeholder until a chip exists", () => {
      const { container } = render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          placeholder="Search languages..."
        />,
      );

      expect(
        screen.getByRole("combobox", { name: "Languages" }),
      ).toHaveAttribute("placeholder", "Search languages...");
      expect(container.querySelector('[data-slot="chips"]')).not.toBeNull();
    });

    it("falls back to the value string for unknown selected values", () => {
      render(
        <Combobox
          multiple
          label="Languages"
          items={languages}
          clear={<button type="button" aria-label="Clear" />}
          trigger={<button type="button" aria-label="Open list" />}
          chipRemove={(item) => (
            <button type="button" aria-label={`Remove ${item.label}`} />
          )}
          value={["unknown"]}
          onValueChange={() => {}}
        />,
      );

      expect(screen.getByText("unknown")).toBeInTheDocument();
    });
  });

  describe("disabled and read-only states", () => {
    it("disables the input and buttons", () => {
      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} disabled defaultValue="apple" />,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toBeDisabled();
      expect(getRoot(input)).toHaveAttribute("data-disabled");
      expect(screen.getByRole("button", { name: "Open list" })).toBeDisabled();
    });

    it("disables through Fieldset", () => {
      render(
        <Fieldset legend="Delivery" disabled>
          <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} />
        </Fieldset>,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toBeDisabled();
      expect(getRoot(input)).toHaveAttribute("data-disabled");
    });

    it("prevents edits when read-only", async () => {
      const user = userEvent.setup();

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          items={fruits}
          readOnly
          defaultValue="apple"
        />,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });

      expect(input).toHaveAttribute("readonly");
      await user.type(input, "x");
      expect(input).toHaveValue("Apple");
    });

    it("supports required", () => {
      render(<Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} required />);

      expect(
        screen.getByRole("combobox", { name: "Fruit" }),
      ).toBeRequired();
    });
  });

  describe("sizes and styling", () => {
    it.each([
      ["xs", "text-xs", "[--ui-combobox-height:28px]"],
      ["sm", "text-xs", "[--ui-combobox-height:32px]"],
      ["md", "text-sm", "[--ui-combobox-height:36px]"],
      ["lg", "text-sm", "[--ui-combobox-height:40px]"],
      ["xl", "text-base", "[--ui-combobox-height:44px]"],
    ] as const)("applies the %s size", (size, textClass, heightClass) => {
      render(<Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />} label="Fruit" items={fruits} size={size} />);

      const input = screen.getByRole("combobox", { name: "Fruit" });
      const root = getRoot(input);

      expect(root).toHaveClass(textClass);
      expect(getSlot(root, "control")).toHaveClass(heightClass);
    });

    it("merges className, style, and ui slot classes", () => {
      const ui = {
        root: "custom-root",
        label: "custom-label",
        control: "custom-control",
        glass: "custom-glass",
        overlay: "custom-overlay",
        input: "custom-input",
        clear: "custom-clear",
        trigger: "custom-trigger",
        description: "custom-description",
      };

      render(
        <Combobox clear={<button type="button" aria-label="Clear" />} trigger={<button type="button" aria-label="Open list" />}
          label="Fruit"
          description="Pick one."
          items={fruits}
          defaultValue="apple"
          className="layout-root"
          style={{ maxWidth: 220 }}
          ui={ui}
        />,
      );

      const input = screen.getByRole("combobox", { name: "Fruit" });
      const root = getRoot(input);

      expect(root).toHaveClass("layout-root", "custom-root");
      expect(root).toHaveStyle({ maxWidth: "220px" });

      for (const [slot, className] of Object.entries(ui)) {
        if (slot !== "root") {
          expect(getSlot(root, slot)).toHaveClass(className);
        }
      }
    });

    it("exposes the expected theme slots", () => {
      const styles = theme();
      const slots = Object.keys(styles).filter(
        (slot) => slot !== "base" || styles.base(),
      );

      expect(slots.sort()).toEqual([
        "chip",
        "chipLabel",
        "chipRemove",
        "chips",
        "clear",
        "control",
        "description",
        "empty",
        "glass",
        "group",
        "groupLabel",
        "input",
        "item",
        "itemIndicator",
        "itemText",
        "label",
        "list",
        "overlay",
        "popup",
        "popupGlass",
        "popupOverlay",
        "positioner",
        "root",
        "trigger",
      ]);
    });
  });
});
