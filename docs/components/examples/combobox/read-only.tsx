"use client";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxReadOnlyDemo() {
  return (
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
      description="The selection can be read but not changed."
      placeholder="Pick a fruit"
      items={fruits}
      defaultValue="banana"
      readOnly
      className="w-full max-w-xs"
    />
  );
}
