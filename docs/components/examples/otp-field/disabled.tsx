"use client";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldDisabledDemo() {
  return (
    <Field
      label="Verification code"
      description="Code entry is temporarily disabled."
      disabled
      className="w-full max-w-xs"
    >
      <OTPField length={6} defaultValue="123" />
    </Field>
  );
}
