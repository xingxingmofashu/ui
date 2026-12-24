import { Button as UIButton } from "@ui-sdk/vue/button";
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
  type VNode,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "../internal/tv";
import theme from "../theme/button";
import { type StyledComponent } from "./styled";

type ButtonTheme = ComponentConfig<typeof theme>;
type ButtonSize = NonNullable<VariantProps<typeof theme>["size"]>;
type ButtonUi = Pick<ButtonTheme["slots"], "glass" | "overlay">;

type ExtraProps = {
  size?: ButtonSize;
  ui?: ButtonUi;
};

type ExtraSlots = {
  leading?: (...args: any[]) => unknown;
  trailing?: (...args: any[]) => unknown;
};

type SlotProps = Record<string, unknown>;

const Button = defineComponent({
  name: "Button",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<ButtonSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<ButtonUi>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });
      const { default: defaultSlot, leading, trailing, ...otherSlots } = slots;

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => {
          const content = defaultSlot?.(slotProps) ?? [];

          return [
            h("span", { "data-ui-slot": "base", class: styles.base() }, [
              h(
                "span",
                {
                  "aria-hidden": "true",
                  "data-ui-slot": "glass",
                  class: cn(styles.glass(), props.ui?.glass),
                },
                [
                  h("span", {
                    "aria-hidden": "true",
                    "data-ui-slot": "overlay",
                    class: cn(styles.overlay(), props.ui?.overlay),
                  }),
                ],
              ),
              leading
                ? h(
                    "span",
                    {
                      "aria-hidden": "true",
                      "data-ui-slot": "leading-icon",
                      class: styles.leadingIcon(),
                    },
                    leading(),
                  )
                : null,
              content.length > 0
                ? h(
                    "span",
                    { "data-ui-slot": "label", class: styles.label() },
                    content,
                  )
                : null,
              trailing
                ? h(
                    "span",
                    {
                      "aria-hidden": "true",
                      "data-ui-slot": "trailing-icon",
                      class: styles.trailingIcon(),
                    },
                    trailing(),
                  )
                : null,
            ]),
          ];
        },
      };

      return h(
        UIButton,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIButton, ExtraProps, ExtraSlots>;

export { Button };
export type { ButtonSize, ButtonUi };
