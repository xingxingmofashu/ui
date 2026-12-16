"use client";

import { Field, NumberField } from "@xingxingmofashu/ui";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function NumberFieldSizeDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {sizes.map((size) => (
        <Field key={size} size={size} label={`Size ${size}`}>
          <NumberField decrementLabel="Decrease" incrementLabel="Increase" size={size} defaultValue={3} />
        </Field>
      ))}
    </div>
  );
}
