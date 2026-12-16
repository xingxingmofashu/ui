"use client";

import { useState } from "react";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldBasicDemo() {
  const [value, setValue] = useState<number | null>(2);

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Field label="Seats" description="Choose between 1 and 12 seats.">
        <NumberField decrementLabel="Decrease" incrementLabel="Increase"
          value={value}
          onValueChange={setValue}
          min={1}
          max={12}
        />
      </Field>

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {value === null ? "None" : `${value} seats`}
      </p>
    </div>
  );
}
