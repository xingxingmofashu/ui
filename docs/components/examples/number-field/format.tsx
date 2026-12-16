"use client";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldFormatDemo() {
  return (
    <Field
      label="Budget"
      description="Formatted as US dollars in whole units."
      className="w-full max-w-xs"
    >
      <NumberField decrementLabel="Decrease" incrementLabel="Increase"
        defaultValue={1200}
        min={0}
        step={100}
        locale="en-US"
        format={{
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }}
      />
    </Field>
  );
}
