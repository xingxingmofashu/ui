import {
  Checkbox as UICheckbox,
  CheckboxGroup as UICheckboxGroup,
  CheckboxIndicator as UICheckboxIndicator,
} from "@ui-sdk/vue/checkbox";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/checkbox";

const Checkbox = defineComponent<typeof UICheckbox>({
  name: "Checkbox",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UICheckbox,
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

const CheckboxGroup = defineComponent<typeof UICheckboxGroup>({
  name: "CheckboxGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UICheckboxGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const CheckboxIndicator = defineComponent<typeof UICheckboxIndicator>({
  name: "CheckboxIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UICheckboxIndicator,
        {
          ...attrs,
          class: cn(styles.indicator(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export { Checkbox, CheckboxGroup, CheckboxIndicator };
export * from "@ui-sdk/vue/checkbox";
