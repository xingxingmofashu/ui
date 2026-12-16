import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { Field } from "../../src/components/field";
import { Fieldset } from "../../src/components/fieldset";
import { OTPField } from "../../src/components/otp-field";
import theme from "../../src/theme/otp-field";

function getRoot(input: HTMLElement) {
  const root = input.closest<HTMLElement>('[data-slot="root"]');

  if (!root) {
    throw new Error("OTPField root was not rendered.");
  }

  return root;
}

function getInputs(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLInputElement>('[data-slot="input"]'),
  );
}

function ControlledOTPField() {
  const [value, setValue] = useState("12");

  return (
    <>
      <Field label="Verification code">
        <OTPField length={6} value={value} onValueChange={setValue} />
      </Field>
      <output data-testid="value">{value}</output>
    </>
  );
}

describe("OTPField", () => {
  describe("accessible names", () => {
    it("associates a Field label and description", () => {
      render(
        <Field
          label="Verification code"
          description="Enter the 6-digit code we sent to your device."
        >
          <OTPField length={6} />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      expect(inputs).toHaveLength(6);
      expect(
        screen.getByRole("textbox", { name: "Verification code" }),
      ).toBe(inputs[0]);
      expect(screen.getByRole("group")).toHaveAccessibleDescription(
        "Enter the 6-digit code we sent to your device.",
      );
    });

    it("labels character slots after the first", () => {
      render(
        <Field label="Verification code">
          <OTPField length={4} />
        </Field>,
      );

      expect(
        screen.getByRole("textbox", { name: "Character 2 of 4" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Character 3 of 4" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Character 4 of 4" }),
      ).toBeInTheDocument();
    });

    it("supports custom slot labels", () => {
      render(
        <Field label="Código">
          <OTPField
            length={3}
            getSlotLabel={(index) => `Dígito ${index + 1} de 3`}
          />
        </Field>,
      );

      expect(
        screen.getByRole("textbox", { name: "Dígito 2 de 3" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Dígito 3 de 3" }),
      ).toBeInTheDocument();
    });

    it("links validation errors from Field", () => {
      render(
        <Field label="Verification code" error="Enter the full code.">
          <OTPField length={6} />
        </Field>,
      );

      const first = screen.getByRole("textbox", { name: "Verification code" });

      expect(first).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByRole("group")).toHaveAccessibleDescription(
        "Enter the full code.",
      );
    });
  });

  describe("structure", () => {
    it("renders length slots with glass, overlay, and input parts", () => {
      render(
        <Field label="Verification code">
          <OTPField length={4} />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);
      const root = getRoot(inputs[0]);
      const slots = root.querySelectorAll('[data-slot="slot"]');

      expect(root).toHaveAttribute("role", "group");
      expect(slots).toHaveLength(4);
      expect(slots[0].querySelector('[data-slot="glass"]')).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(slots[0].querySelector('[data-slot="overlay"]')).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(inputs[0]).toHaveAttribute("data-slot", "input");
      expect(inputs[0]).toHaveAttribute("autocomplete", "one-time-code");
    });

    it("forwards refs to the root element", () => {
      const ref = createRef<HTMLDivElement>();

      render(
        <Field label="Verification code">
          <OTPField ref={ref} length={4} />
        </Field>,
      );

      expect(ref.current).toHaveAttribute("data-slot", "root");
    });
  });

  describe("value management", () => {
    it("accepts typed digits, advances focus, and notifies value callbacks", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onValueComplete = vi.fn();

      render(
        <Field label="Verification code">
          <OTPField
            length={4}
            onValueChange={onValueChange}
            onValueComplete={onValueComplete}
          />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      await user.click(inputs[0]);
      await user.keyboard("1234");

      expect(inputs.map((input) => input.value)).toEqual(["1", "2", "3", "4"]);
      expect(onValueChange).toHaveBeenLastCalledWith(
        "1234",
        expect.objectContaining({ reason: "input-change" }),
      );
      expect(onValueComplete).toHaveBeenCalledWith(
        "1234",
        expect.objectContaining({ reason: "input-change" }),
      );
    });

    it("supports controlled values", async () => {
      const user = userEvent.setup();

      render(<ControlledOTPField />);

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      expect(inputs.map((input) => input.value)).toEqual([
        "1",
        "2",
        "",
        "",
        "",
        "",
      ]);
      expect(screen.getByTestId("value")).toHaveTextContent("12");

      await user.click(inputs[2]);
      await user.keyboard("3");

      expect(screen.getByTestId("value")).toHaveTextContent("123");
      expect(inputs[2]).toHaveValue("3");
    });

    it("rejects invalid characters and reports them", async () => {
      const user = userEvent.setup();
      const onValueInvalid = vi.fn();

      render(
        <Field label="Verification code">
          <OTPField length={4} onValueInvalid={onValueInvalid} />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      await user.click(inputs[0]);
      await user.keyboard("a");

      expect(inputs[0]).toHaveValue("");
      expect(onValueInvalid).toHaveBeenCalledWith(
        "a",
        expect.any(Object),
      );
    });

    it("supports alphanumeric validation", async () => {
      const user = userEvent.setup();

      render(
        <Field label="Recovery code">
          <OTPField length={4} validationType="alphanumeric" />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      await user.click(inputs[0]);
      await user.keyboard("a1b2");

      expect(inputs.map((input) => input.value)).toEqual(["a", "1", "b", "2"]);
    });

    it("supports Backspace and arrow-key navigation", async () => {
      const user = userEvent.setup();

      render(
        <Field label="Verification code">
          <OTPField length={4} defaultValue="12" />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      await user.click(inputs[1]);
      await user.keyboard("{Backspace}");

      expect(inputs.map((input) => input.value)).toEqual(["1", "", "", ""]);

      await user.keyboard("{ArrowRight}");
      await user.keyboard("9");

      expect(inputs[1]).toHaveValue("9");
    });

    it("masks characters when requested", () => {
      const { container } = render(
        <Field label="Verification code">
          <OTPField length={4} mask defaultValue="12" />
        </Field>,
      );

      const inputs = getInputs(container);

      for (const input of inputs) {
        expect(input).toHaveAttribute("type", "password");
      }
      expect(inputs[0]).toHaveValue("1");
    });

    it("submits its value through a named form field", () => {
      render(
        <form data-testid="form">
          <Field label="Verification code">
            <OTPField length={4} name="code" defaultValue="1234" />
          </Field>
        </form>,
      );

      const form = screen.getByTestId("form") as HTMLFormElement;

      expect(new FormData(form).get("code")).toBe("1234");
    });
  });

  describe("disabled and read-only states", () => {
    it("disables all inputs through Field", () => {
      render(
        <Field label="Verification code" disabled>
          <OTPField length={4} />
        </Field>,
      );

      for (const input of (screen.getAllByRole("textbox") as HTMLInputElement[])) {
        expect(input).toBeDisabled();
      }
      expect(getRoot((screen.getAllByRole("textbox") as HTMLInputElement[])[0])).toHaveAttribute(
        "data-disabled",
      );
    });

    it("disables all inputs through Fieldset", () => {
      render(
        <Fieldset legend="Security" disabled>
          <Field label="Verification code">
            <OTPField length={4} />
          </Field>
        </Fieldset>,
      );

      for (const input of (screen.getAllByRole("textbox") as HTMLInputElement[])) {
        expect(input).toBeDisabled();
      }
    });

    it("prevents changes when read-only", async () => {
      const user = userEvent.setup();

      render(
        <Field label="Verification code">
          <OTPField length={4} readOnly defaultValue="12" />
        </Field>,
      );

      const inputs = (screen.getAllByRole("textbox") as HTMLInputElement[]);

      for (const input of inputs) {
        expect(input).toHaveAttribute("readonly");
      }

      await user.click(inputs[0]);
      await user.keyboard("9");

      expect(inputs.map((input) => input.value)).toEqual(["1", "2", "", ""]);
    });

    it("marks the field required", () => {
      render(
        <Field label="Verification code">
          <OTPField length={4} required />
        </Field>,
      );

      for (const input of (screen.getAllByRole("textbox") as HTMLInputElement[])) {
        expect(input).toBeRequired();
      }
    });
  });

  describe("sizes and styling", () => {
    it.each([
      ["xs", "text-xs", "[--ui-otp-slot-size:28px]"],
      ["sm", "text-xs", "[--ui-otp-slot-size:32px]"],
      ["md", "text-sm", "[--ui-otp-slot-size:36px]"],
      ["lg", "text-sm", "[--ui-otp-slot-size:40px]"],
      ["xl", "text-base", "[--ui-otp-slot-size:44px]"],
    ] as const)("applies the %s size", (size, textClass, slotClass) => {
      render(
        <Field label="Verification code">
          <OTPField length={4} size={size} />
        </Field>,
      );

      const root = getRoot((screen.getAllByRole("textbox") as HTMLInputElement[])[0]);

      expect(root).toHaveClass(textClass, slotClass);
    });

    it("merges className, style, and ui slot classes", () => {
      const ui = {
        root: "custom-root",
        slot: "custom-slot",
        glass: "custom-glass",
        overlay: "custom-overlay",
        input: "custom-input",
      };

      render(
        <Field label="Verification code">
          <OTPField
            length={4}
            className="layout-root"
            style={{ maxWidth: 220 }}
            ui={ui}
          />
        </Field>,
      );

      const input = (screen.getAllByRole("textbox") as HTMLInputElement[])[0];
      const root = getRoot(input);
      const slot = root.querySelector<HTMLElement>('[data-slot="slot"]');

      expect(root).toHaveClass("layout-root", "custom-root");
      expect(root).toHaveStyle({ maxWidth: "220px" });
      expect(slot).toHaveClass("custom-slot");
      expect(slot?.querySelector('[data-slot="glass"]')).toHaveClass(
        "custom-glass",
      );
      expect(slot?.querySelector('[data-slot="overlay"]')).toHaveClass(
        "custom-overlay",
      );
      expect(input).toHaveClass("custom-input");
    });

    it("exposes the expected theme slots", () => {
      const styles = theme();
      const slots = Object.keys(styles).filter(
        (slot) => slot !== "base" || styles.base(),
      );

      expect(slots.sort()).toEqual([
        "glass",
        "input",
        "overlay",
        "root",
        "slot",
      ]);
    });
  });
});
