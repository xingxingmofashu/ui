"use client";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldMaskDemo() {
  return (
    <Field
      label="Verification code"
      description="Digits are masked as you type."
      className="w-full max-w-xs"
    >
      <OTPField length={6} mask defaultValue="12" />
    </Field>
  );
}
