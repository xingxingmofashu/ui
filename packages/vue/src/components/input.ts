import {
  Input as UIInput,
  InputClear as UIInputClear,
  InputGroup as UIInputGroup,
} from "@ui-sdk/vue/input";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/input";

const Input = defineComponent<typeof UIInput>({
  name: "Input",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h("span", { class: styles.root() }, [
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
        h(
          UIInput,
          {
            ...attrs,
            class: cn(styles.input(), normalizeClass(attrs.class)),
          },
          slots,
        ),
      ]);
    };
  },
});

const InputGroup = defineComponent<typeof UIInputGroup>({
  name: "InputGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIInputGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        {
          ...otherSlots,
          default: (slotProps: Record<string, unknown>) => [
            h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "glass",
                class: styles.groupGlass(),
              },
              [
                h("span", {
                  "aria-hidden": "true",
                  "data-ui-slot": "overlay",
                  class: styles.groupOverlay(),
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

const InputClear = defineComponent<typeof UIInputClear>({
  name: "InputClear",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIInputClear,
        {
          ...attrs,
          class: cn(styles.clear(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export { Input, InputClear, InputGroup };
export * from "@ui-sdk/vue/input";
