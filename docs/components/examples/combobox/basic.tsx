"use client";

import { useState } from "react";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
  { value: "orange", label: "Orange" },
];

export default function ComboboxBasicDemo() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Combobox
        clear={
          <button type="button" aria-label="Clear">
            <X />
          </button>
        }
        trigger={
          <button type="button" aria-label="Open list">
            <ChevronDown />
          </button>
        }
        label="Fruit"
        description="Search and choose the fruit for the next delivery."
        placeholder="Search fruit..."
        items={fruits}
        value={value}
        onValueChange={setValue}
      />

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Selected: {value ?? "None"}
      </p>
    </div>
  );
}
