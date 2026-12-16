"use client";

import { Field, OTPField } from "@xingxingmofashu/ui";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function OTPFieldSizeDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {sizes.map((size) => (
        <Field key={size} size={size} label={`Size ${size}`}>
          <OTPField length={4} size={size} />
        </Field>
      ))}
    </div>
  );
}
