import {
  Popover,
  PopoverArrow as UIPopoverArrow,
  PopoverClose as UIPopoverClose,
  PopoverContent as UIPopoverContent,
  PopoverDescription as UIPopoverDescription,
  PopoverShortcut as UIPopoverShortcut,
  PopoverTitle as UIPopoverTitle,
  PopoverTrigger as UIPopoverTrigger,
} from "@ui-sdk/vue/popover";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/popover";

const PopoverTrigger = defineComponent<typeof UIPopoverTrigger>({
  name: "PopoverTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIPopoverTrigger, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIPopoverTrigger,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        {
          ...otherSlots,
          default: (slotProps: Record<string, unknown>) => [
            h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "glass",
                class: styles.glass(),
              },
              [
                h("span", {
                  "aria-hidden": "true",
                  "data-ui-slot": "overlay",
                  class: styles.overlay(),
                }),
              ],
            ),
            defaultSlot?.(slotProps),
          ],
        },
      );
    };
  },
});

const PopoverContent = defineComponent<typeof UIPopoverContent>({
  name: "PopoverContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIPopoverContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
        },
        {
          ...otherSlots,
          default: (slotProps: Record<string, unknown>) => [
            h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "glass",
                class: styles.glass(),
              },
              [
                h("span", {
                  "aria-hidden": "true",
                  "data-ui-slot": "overlay",
                  class: styles.overlay(),
                }),
              ],
            ),
            defaultSlot?.(slotProps),
          ],
        },
      );
    };
  },
});

const PopoverTitle = defineComponent<typeof UIPopoverTitle>({
  name: "PopoverTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIPopoverTitle,
        {
          ...attrs,
          class: cn(styles.title(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const PopoverDescription = defineComponent<typeof UIPopoverDescription>({
  name: "PopoverDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIPopoverDescription,
        {
          ...attrs,
          class: cn(styles.description(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const PopoverClose = defineComponent<typeof UIPopoverClose>({
  name: "PopoverClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIPopoverClose, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIPopoverClose,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        {
          ...otherSlots,
          default: (slotProps: Record<string, unknown>) => [
            h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "glass",
                class: styles.glass(),
              },
              [
                h("span", {
                  "aria-hidden": "true",
                  "data-ui-slot": "overlay",
                  class: styles.overlay(),
                }),
              ],
            ),
            defaultSlot?.(slotProps),
          ],
        },
      );
    };
  },
});

const PopoverArrow = defineComponent<typeof UIPopoverArrow>({
  name: "PopoverArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIPopoverArrow,
        {
          ...attrs,
          class: cn(styles.arrow(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const PopoverShortcut = defineComponent<typeof UIPopoverShortcut>({
  name: "PopoverShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIPopoverShortcut,
        {
          ...attrs,
          class: cn(styles.shortcut(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
};
export * from "@ui-sdk/vue/popover";
