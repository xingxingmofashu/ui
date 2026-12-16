"use client";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ComboboxSizeDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {sizes.map((size) => (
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
          key={size}
          size={size}
          label={`Size ${size}`}
          placeholder={`${size} combobox`}
          items={fruits}
        />
      ))}
    </div>
  );
}
