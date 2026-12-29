"use client";

import { useState } from "react";

import {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
} from "@xingxingmofashu/ui/react/checkbox";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";

const options = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push notifications" },
];
const allValues = options.map((option) => option.value);

export default function CheckboxBasicDemo() {
  const [selected, setSelected] = useState(["email"]);

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Notifications</FieldLabel>
      <FieldDescription>
        Choose how we tell you about your orders.
      </FieldDescription>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        allValues={allValues}
        className="mt-2"
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-3 text-sm text-ui-ink"
          >
            <Checkbox value={option.value}>
              <CheckboxIndicator />
            </Checkbox>
            {option.label}
          </label>
        ))}
      </CheckboxGroup>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {selected.length ? selected.join(", ") : "none"}
      </p>
    </Field>
  );
}
