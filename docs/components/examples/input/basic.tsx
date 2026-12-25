"use client";

import { Mail, X } from "lucide-react";
import { useState } from "react";

import {
  Input,
  InputClear,
  InputGroup,
} from "@xingxingmofashu/ui/react/input";

export default function InputBasicDemo() {
  const [value, setValue] = useState("hello@example.com");

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <label className="flex flex-col gap-1.5 text-sm text-ui-ink">
        Email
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
      </label>
      <Input size="sm" aria-label="Small input" placeholder="Small input" />
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Value: {value || "empty"}
      </p>
    </div>
  );
}
