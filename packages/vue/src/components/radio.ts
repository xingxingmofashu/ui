import {
  Radio as UIRadio,
  RadioGroup as UIRadioGroup,
  RadioIndicator as UIRadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/vue/radio";
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
  type PropType,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/radio";

type RadioSize = NonNullable<VariantProps<typeof theme>["size"]>;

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

function styledPart<C extends Component>(
  name: string,
  component: C,
  getTheme: () => string,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () =>
        h(
          component,
          {
            ...attrs,
            class: cn(getTheme(), normalizeClass(attrs.class)),
          },
          slots,
        );
    },
  }) as unknown as C;
}

const RadioGroup = styledPart(
  "RadioGroup",
  UIRadioGroup,
  () => theme().group(),
);

const Radio = defineComponent({
  name: "Radio",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<RadioSize>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h(
        UIRadio as unknown as Component,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIRadio, { size?: RadioSize }>;

const RadioIndicator = styledPart(
  "RadioIndicator",
  UIRadioIndicator,
  () => theme().indicator(),
);

export { Radio, RadioGroup, RadioIndicator, createRadioGroupController };
export type { RadioSize };
