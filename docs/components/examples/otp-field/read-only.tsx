"use client";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldReadOnlyDemo() {
  return (
    <Field
      label="Backup code"
      description="This code can be selected and copied, but not edited."
      className="w-full max-w-xs"
    >
      <OTPField length={6} readOnly defaultValue="482913" />
    </Field>
  );
}
