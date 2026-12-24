const groupOrder = ["Element", "Overlay"] as const;

type ComponentGroup = (typeof groupOrder)[number];

const componentGroups: Partial<Record<string, ComponentGroup>> = {
  accordion: "Element",
  button: "Element",
  dialog: "Overlay",
};

function toTitle(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getComponentMeta(id: string) {
  return { title: toTitle(id), group: componentGroups[id] ?? "Element" };
}

export { getComponentMeta, groupOrder, toTitle };
