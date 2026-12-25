"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import { Textarea } from "@xingxingmofashu/ui/react/textarea";

export default function TextareaBasicDemo() {
  const [bio, setBio] = useState(
    "Product designer in Lisbon. I write about type and interfaces.",
  );

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Bio</FieldLabel>
      <Textarea
        value={bio}
        onValueChange={setBio}
        autoResize
        maxLength={160}
        className="max-h-48 resize-none"
        placeholder="Tell us about yourself"
      />
      <FieldDescription>{bio.length} / 160 characters</FieldDescription>
    </Field>
  );
}
