"use client";

import { useState } from "react";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
];

export default function ComboboxCustomDemo() {
  const [value, setValue] = useState<string[]>(["react"]);

  return (
    <Combobox
      multiple
      label="Frameworks"
      description="Custom clear, trigger, chips, and chip remove elements."
      placeholder="Search frameworks..."
      items={frameworks}
      value={value}
      onValueChange={setValue}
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
      chips={
        <div
          aria-label="Selected frameworks"
          className="rounded-lg bg-ui-ink/5 px-1.5"
        />
      }
      chipRemove={(item) => (
        <button type="button" aria-label={`Remove ${item.label}`}>
          <X />
        </button>
      )}
    />
  );
}
