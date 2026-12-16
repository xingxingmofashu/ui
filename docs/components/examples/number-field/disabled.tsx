"use client";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldDisabledDemo() {
  return (
    <Field
      label="Locked seats"
      description="This quantity cannot be changed."
      disabled
      className="w-full max-w-xs"
    >
      <NumberField decrementLabel="Decrease" incrementLabel="Increase" defaultValue={4} min={0} max={10} />
    </Field>
  );
}
