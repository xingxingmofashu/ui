import {
  Checkbox as UICheckbox,
  CheckboxGroup as UICheckboxGroup,
  CheckboxIndicator as UICheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
} from "@ui-sdk/vue/checkbox";
import { cn } from "cn";
import { Check, Minus } from "@lucide/vue";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
  type PropType,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/checkbox";

type CheckboxSize = NonNullable<VariantProps<typeof theme>["size"]>;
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

const Checkbox = defineComponent({
  name: "Checkbox",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<CheckboxSize>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h(
        UICheckbox,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UICheckbox, { size?: CheckboxSize }>;

const CheckboxIndicator = defineComponent({
  name: "CheckboxIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      const mergedSlots = defaultSlot
        ? slots
        : {
            ...otherSlots,
            default: (slotProps: SlotProps) => {
              const state = slotProps.state as
                | { indeterminate?: boolean }
                | undefined;
              const Icon = state?.indeterminate ? Minus : Check;

              return h(Icon, { "aria-hidden": "true" });
            },
          };

      return h(
        UICheckboxIndicator,
        {
          ...attrs,
          class: cn(styles.indicator(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UICheckboxIndicator, {}>;

const CheckboxGroup = styledPart(
  "CheckboxGroup",
  UICheckboxGroup,
  () => theme().group(),
);

export {
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
};
export type { CheckboxSize };
