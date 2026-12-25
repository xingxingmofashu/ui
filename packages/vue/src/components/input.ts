import {
  Input as UIInput,
  InputClear as UIInputClear,
  InputGroup as UIInputGroup,
  createInputController,
} from "@ui-sdk/vue/input";
import { cn, type ClassValue } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
  type VNode,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/input";

type InputSize = NonNullable<VariantProps<typeof theme>["size"]>;
type InputUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};
type SlotProps = Record<string, unknown>;

type StyledComponent<C, ExtraProps, ExtraSlots = {}> = C extends abstract new (
  ...args: any[]
) => infer Instance
  ? new (...args: any[]) => Omit<Instance, "$props" | "$slots"> & {
      $props: (Instance extends { $props: infer Props } ? Props : {}) &
        ExtraProps;
      $slots: (Instance extends { $slots: infer Slots } ? Slots : {}) &
        ExtraSlots;
    }
  : C;

const Input = defineComponent({
  name: "Input",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<InputSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<InputUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h("span", { class: styles.root() }, [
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
}) as unknown as StyledComponent<
  typeof UIInput,
  { size?: InputSize; ui?: InputUI }
>;

const InputGroup = defineComponent({
  name: "InputGroup",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<InputSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<InputUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });
      const { default: defaultSlot, ...otherSlots } = slots;

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => [
          h(
            "span",
            {
              "aria-hidden": "true",
              "data-ui-slot": "glass",
              class: cn(styles.groupGlass(), props.ui?.glass),
            },
            [
              h("span", {
                "aria-hidden": "true",
                "data-ui-slot": "overlay",
                class: cn(styles.groupOverlay(), props.ui?.overlay),
              }),
            ],
          ),
          ...(defaultSlot?.(slotProps) ?? []),
        ],
      };

      return h(
        UIInputGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIInputGroup,
  { size?: InputSize; ui?: InputUI }
>;

const InputClear = defineComponent({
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
}) as unknown as StyledComponent<typeof UIInputClear, {}>;

export { Input, InputClear, InputGroup, createInputController };
export type { InputSize, InputUI };
