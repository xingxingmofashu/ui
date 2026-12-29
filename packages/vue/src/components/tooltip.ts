import {
  Tooltip,
  TooltipArrow as UITooltipArrow,
  TooltipContent as UITooltipContent,
  TooltipShortcut as UITooltipShortcut,
  TooltipTrigger as UITooltipTrigger,
} from "@ui-sdk/vue/tooltip";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/tooltip";

const TooltipTrigger = defineComponent<typeof UITooltipTrigger>({
  name: "TooltipTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UITooltipTrigger, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UITooltipTrigger,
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

const TooltipContent = defineComponent<typeof UITooltipContent>({
  name: "TooltipContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UITooltipContent,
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

const TooltipArrow = defineComponent<typeof UITooltipArrow>({
  name: "TooltipArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UITooltipArrow,
        {
          ...attrs,
          class: cn(styles.arrow(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const TooltipShortcut = defineComponent<typeof UITooltipShortcut>({
  name: "TooltipShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UITooltipShortcut,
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
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
};
export * from "@ui-sdk/vue/tooltip";
