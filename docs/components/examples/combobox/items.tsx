"use client";

import { ChevronDown, X } from "lucide-react";

import { Combobox } from "@xingxingmofashu/ui";

const produce = [
  {
    label: "Fruits",
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cherry" },
      { value: "durian", label: "Durian", disabled: true },
    ],
  },
  {
    label: "Vegetables",
    items: [
      { value: "carrot", label: "Carrot" },
      { value: "kale", label: "Kale" },
      { value: "spinach", label: "Spinach" },
    ],
  },
];

export default function ComboboxItemsDemo() {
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
      label="Produce"
      description="Options are grouped and can be filtered by typing."
      placeholder="Search produce..."
      items={produce}
      className="w-full max-w-xs"
    />
  );
}
