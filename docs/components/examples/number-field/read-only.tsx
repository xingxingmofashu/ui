"use client";

import { Field, NumberField } from "@xingxingmofashu/ui";

export default function NumberFieldReadOnlyDemo() {
  return (
    <Field
      label="Confirmed seats"
      description="Read-only values stay focusable and copyable."
      className="w-full max-w-xs"
    >
      <NumberField decrementLabel="Decrease" incrementLabel="Increase" readOnly defaultValue={6} min={0} max={10} />
    </Field>
  );
}
