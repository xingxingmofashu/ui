"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@xingxingmofashu/ui/react/field";
import { Input } from "@xingxingmofashu/ui/react/input";

export default function FieldBasicDemo() {
  const [email, setEmail] = useState("");
  const invalid = email.length > 0 && !email.includes("@");

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Account</FieldLegend>
      <FieldGroup>
        <Field invalid={invalid || undefined}>
          <FieldLabel>Email</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={setEmail}
            placeholder="you@example.com"
          />
          <FieldDescription>Used only for sign-in.</FieldDescription>
          {invalid ? (
            <FieldError match>Enter a valid email address.</FieldError>
          ) : null}
        </Field>
        <Field disabled>
          <FieldLabel>Username</FieldLabel>
          <Input defaultValue="hollis" />
          <FieldDescription>Disabled by its field.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
