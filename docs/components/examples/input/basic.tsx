"use client";

import { Mail, X } from "lucide-react";
import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import {
  Input,
  InputClear,
  InputGroup,
} from "@xingxingmofashu/ui/react/input";

export default function InputBasicDemo() {
  const [value, setValue] = useState("hello@example.com");

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <InputGroup>
          <Mail aria-hidden="true" className="size-4 opacity-60" />
          <Input
            placeholder="you@example.com"
            value={value}
            onValueChange={setValue}
          />
          <InputClear aria-label="Clear email">
            <X aria-hidden="true" />
          </InputClear>
        </InputGroup>
        <FieldDescription>We only use it for sign-in.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Small input</FieldLabel>
        <Input size="sm" placeholder="Small input" />
      </Field>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Value: {value || "empty"}
      </p>
    </div>
  );
}
