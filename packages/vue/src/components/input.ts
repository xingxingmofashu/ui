import {
  Input as UIInput,
  InputClear as UIInputClear,
  InputGroup as UIInputGroup,
  createInputController,
} from "@ui-sdk/vue/input";
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/input";

type InputSize = NonNullable<VariantProps<typeof theme>["size"]>;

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
  },
  setup(props, { attrs }) {
    return () => {
      const styles = theme({ size: props.size });

      return h(UIInput, {
        ...attrs,
        class: cn(styles.input(), normalizeClass(attrs.class)),
      });
    };
  },
}) as unknown as StyledComponent<typeof UIInput, { size?: InputSize }>;

const InputGroup = defineComponent({
  name: "InputGroup",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<InputSize>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h(
        UIInputGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIInputGroup, { size?: InputSize }>;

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
export type { InputSize };
