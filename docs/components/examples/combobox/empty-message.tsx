"use client";

import { Combobox } from "@xingxingmofashu/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function ComboboxEmptyMessageDemo() {
  return (
    <Combobox clearLabel="Clear" triggerLabel="Open list"
      label="Fruit"
      description="Try searching for a fruit that is not in the list."
      placeholder="Search fruit..."
      items={fruits}
      emptyMessage="No fruit matches your search."
      className="w-full max-w-xs"
    />
  );
}
