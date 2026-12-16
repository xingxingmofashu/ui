"use client";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxReadOnlyDemo() {
  return (
    <Combobox clearLabel="Clear" triggerLabel="Open list"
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
