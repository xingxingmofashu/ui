"use client";

import { useState } from "react";

import { Field, OTPField } from "@xingxingmofashu/ui";

export default function OTPFieldBasicDemo() {
  const [code, setCode] = useState("");

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Field
        label="Verification code"
        description="Enter the 6-digit code we sent to your device."
      >
        <OTPField length={6} value={code} onValueChange={setCode} />
      </Field>

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        {code.length === 6
          ? "Code complete."
          : `${code.length} of 6 digits entered.`}
      </p>
    </div>
  );
}
