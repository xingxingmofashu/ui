"use client";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxDisabledDemo() {
  return (
    <Combobox
      clear="Clear"
      trigger="Open list"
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
