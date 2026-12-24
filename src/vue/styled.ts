import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
} from "vue";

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

type ThemedPartOptions<C extends Component> = {
  name: string;
  component: C;
  theme: () => string;
};

/** Wraps a Vue SDK part with merged theme classes and transparent attrs/slots. */
function themedPart<C extends Component>({
  name,
  component,
  theme,
}: ThemedPartOptions<C>) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () =>
        h(
          component,
          {
            ...attrs,
            class: cn(theme(), normalizeClass(attrs.class)),
          },
          slots,
        );
    },
  }) as unknown as C;
}

export { themedPart };
export type { StyledComponent };
