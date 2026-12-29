"use client";

import { useState } from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import { Switch, SwitchThumb } from "@xingxingmofashu/ui/react/switch";

export default function SwitchBasicDemo() {
  const [on, setOn] = useState(true);

  return (
    <Field className="w-full max-w-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <FieldLabel>Weekly digest</FieldLabel>
          <FieldDescription>
            A summary of your week, every Monday.
          </FieldDescription>
        </div>
        <Switch checked={on} onCheckedChange={setOn}>
          <SwitchThumb />
        </Switch>
      </div>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Status: {on ? "On" : "Off"}
      </p>
    </Field>
  );
}
