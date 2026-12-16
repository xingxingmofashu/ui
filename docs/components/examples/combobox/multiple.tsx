"use client";

import { useState } from "react";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const languages = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "rust", label: "Rust" },
  { value: "go", label: "Go" },
];

export default function ComboboxMultipleDemo() {
  const [value, setValue] = useState<string[]>(["typescript"]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox
        multiple
        label="Languages"
        description="Choose the languages used in the project."
        placeholder="Search languages..."
        items={languages}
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
        chips={<div aria-label="Selected languages" />}
        chipRemove={(item) => (
          <button type="button" aria-label={`Remove ${item.label}`}>
            <X />
          </button>
        )}
      />

      <p aria-live="polite" className="text-sm text-ui-ink/70">
        {value.length} selected
      </p>
    </div>
  );
}
