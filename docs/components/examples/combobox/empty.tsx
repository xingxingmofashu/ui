"use client";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxEmptyDemo() {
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
      description="Try searching for a fruit that is not in the list."
      placeholder="Search fruit..."
      items={fruits}
      empty="No fruit matches your search."
      className="w-full max-w-xs"
    />
  );
}
