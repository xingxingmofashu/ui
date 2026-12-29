import {
  Switch as UISwitch,
  SwitchThumb as UISwitchThumb,
  createSwitchController,
} from "@ui-sdk/vue/switch";
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
  type PropType,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/switch";

type SwitchSize = NonNullable<VariantProps<typeof theme>["size"]>;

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

const Switch = defineComponent({
  name: "Switch",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<SwitchSize>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h(
        UISwitch,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UISwitch, { size?: SwitchSize }>;

const SwitchThumb = styledPart(
  "SwitchThumb",
  UISwitchThumb,
  () => theme().thumb(),
);

export { Switch, SwitchThumb, createSwitchController };
export type { SwitchSize };
