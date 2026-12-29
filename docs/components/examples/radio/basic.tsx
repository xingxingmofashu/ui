"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import {
  Radio,
  RadioGroup,
  RadioIndicator,
} from "@xingxingmofashu/ui/react/radio";

const plans = [
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
];

export default function RadioBasicDemo() {
  const [plan, setPlan] = useState<string | null>("pro");

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Plan</FieldLabel>
      <FieldDescription>Pick the plan that fits your team.</FieldDescription>
      <RadioGroup value={plan} onValueChange={setPlan} className="mt-2">
        {plans.map((item) => (
          <label
            key={item.value}
            className="flex items-center gap-3 text-sm text-ui-ink"
          >
            <Radio value={item.value}>
              <RadioIndicator />
            </Radio>
            {item.label}
          </label>
        ))}
      </RadioGroup>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {plan ?? "none"}
      </p>
    </Field>
  );
}
