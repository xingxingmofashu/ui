"use client";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldLengthDemo() {
  return (
    <Field
      label="PIN"
      description="Enter your 4-digit PIN."
      className="w-full max-w-xs"
    >
      <OTPField length={4} />
    </Field>
  );
}
