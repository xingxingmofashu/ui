"use client";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldStepDemo() {
  return (
    <Field
      label="Quantity"
      description="Step by 5; hold Shift for 25 or Alt for 0.5."
      className="w-full max-w-xs"
    >
      <NumberField decrementLabel="Decrease" incrementLabel="Increase"
        defaultValue={10}
        min={0}
        max={100}
        step={5}
        smallStep={0.5}
        largeStep={25}
      />
    </Field>
  );
}
