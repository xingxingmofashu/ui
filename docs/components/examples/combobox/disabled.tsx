"use client";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxDisabledDemo() {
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
      description="The selection cannot be changed."
      placeholder="Pick a fruit"
      items={fruits}
      defaultValue="apple"
      disabled
      className="w-full max-w-xs"
    />
  );
}
