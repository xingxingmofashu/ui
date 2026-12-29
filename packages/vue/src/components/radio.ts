import {
  Radio as UIRadio,
  RadioGroup as UIRadioGroup,
  RadioIndicator as UIRadioIndicator,
} from "@ui-sdk/vue/radio";
import { cn } from "cn";
import { defineComponent, h, normalizeClass, type Component } from "vue";

import theme from "@xingxingmofashu/ui/theme/radio";

const RadioGroup = defineComponent<typeof UIRadioGroup>({
  name: "RadioGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIRadioGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const Radio = defineComponent<typeof UIRadio>({
  name: "Radio",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIRadio as Component,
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

const RadioIndicator = defineComponent<typeof UIRadioIndicator>({
  name: "RadioIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIRadioIndicator,
        {
          ...attrs,
          class: cn(styles.indicator(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export { Radio, RadioGroup, RadioIndicator };
export * from "@ui-sdk/vue/radio";
