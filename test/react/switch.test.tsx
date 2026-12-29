import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import {
  Switch,
  SwitchThumb,
  createSwitchController,
} from "@xingxingmofashu/ui/react/switch";

function ControlledSwitch() {
  const [checked, setChecked] = useState(false);
  return (
    <label>
      <Switch
        aria-label="Weekly digest"
        checked={checked}
        onCheckedChange={setChecked}
      >
        <SwitchThumb />
      </Switch>
      Weekly digest
    </label>
  );
}

describe("v2 React Switch", () => {
  it("renders a styled switch with its thumb and toggles", async () => {
    const user = userEvent.setup();
    render(
      <label>
        <Switch aria-label="Airplane mode" size="lg" className="consumer-class">
          <SwitchThumb />
        </Switch>
        Airplane mode
      </label>,
    );

    const control = screen.getByRole("switch", { name: "Airplane mode" });
    expect(control).toHaveAttribute("data-slot", "switch");
    expect(control).toHaveClass("ui-glass", "consumer-class");
    expect(control.className).toContain("--ui-switch-width:52px");

    const thumb = control.querySelector('[data-slot="switch-thumb"]')!;
    expect(thumb).toHaveClass("bg-ui-surface");
    expect(thumb).not.toHaveAttribute("data-checked");

    await user.click(control);
    expect(control).toHaveAttribute("data-checked");
    expect(thumb).toHaveAttribute("data-checked");
  });

  it("supports controlled checked state", async () => {
    const user = userEvent.setup();
    render(<ControlledSwitch />);

    const control = screen.getByRole("switch", { name: "Weekly digest" });
    expect(control).toHaveAttribute("data-unchecked");

    await user.click(control);
    await waitFor(() => expect(control).toHaveAttribute("data-checked"));

    await user.click(control);
    await waitFor(() => expect(control).toHaveAttribute("data-unchecked"));
  });

  it("supports disabled, readOnly, custom thumb content, and controllers", () => {
    render(
      <>
        <Switch aria-label="Disabled" disabled>
          <SwitchThumb />
        </Switch>
        <Switch aria-label="Read only" readOnly defaultChecked>
          <SwitchThumb>
            <span data-testid="thumb-icon" />
          </SwitchThumb>
        </Switch>
      </>,
    );

    expect(screen.getByRole("switch", { name: "Disabled" })).toBeDisabled();
    expect(screen.getByRole("switch", { name: "Disabled" })).toHaveAttribute(
      "data-disabled",
    );

    const readOnly = screen.getByRole("switch", { name: "Read only" });
    expect(readOnly).toHaveAttribute("data-readonly");
    expect(readOnly).toHaveAttribute("data-checked");
    expect(screen.getByTestId("thumb-icon")).toBeTruthy();
    expect(typeof createSwitchController).toBe("function");
  });
});
