import {
  Tooltip as UITooltip,
  TooltipArrow as UITooltipArrow,
  TooltipContent as UITooltipContent,
  TooltipShortcut as UITooltipShortcut,
  TooltipTrigger as UITooltipTrigger,
  createTooltipController,
} from "@ui-sdk/vue/tooltip";
import { cn, type ClassValue } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
  type PropType,
  type VNode,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/tooltip";

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type TooltipUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};
type ButtonUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type StyledComponent<C, ExtraProps> = C extends abstract new (
  ...args: any[]
) => infer Instance
  ? new (...args: any[]) => Omit<Instance, "$props"> & {
      $props: (Instance extends { $props: infer Props } ? Props : {}) &
        ExtraProps;
    }
  : C;

type SlotProps = Record<string, unknown>;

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

function buttonSlots(
  slots: Record<string, ((props?: SlotProps) => VNode[]) | undefined>,
  props: { size?: ButtonSize; ui?: ButtonUI },
) {
  const styles = buttonTheme({ size: props.size });
  const { default: defaultSlot, ...otherSlots } = slots;

  return {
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
          content.length > 0
            ? h(
                "span",
                { "data-ui-slot": "label", class: styles.label() },
                content,
              )
            : null,
        ]),
      ];
    },
  };
}

const Tooltip = UITooltip;
const TooltipArrow = styledPart(
  "TooltipArrow",
  UITooltipArrow,
  () => theme().arrow(),
);
const TooltipShortcut = styledPart(
  "TooltipShortcut",
  UITooltipShortcut,
  () => theme().shortcut(),
);

const TooltipTrigger = defineComponent({
  name: "TooltipTrigger",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<ButtonSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<ButtonUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = buttonTheme({ size: props.size });

      if (slots.render) {
        return h(UITooltipTrigger, attrs, slots);
      }

      return h(
        UITooltipTrigger,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UITooltipTrigger,
  { size?: ButtonSize; ui?: ButtonUI }
>;

const TooltipContent = defineComponent({
  name: "TooltipContent",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<TooltipUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => [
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
            "div",
            { "data-ui-slot": "content", class: styles.content() },
            defaultSlot?.(slotProps) ?? [],
          ),
        ],
      };

      return h(
        UITooltipContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UITooltipContent, { ui?: TooltipUI }>;

export {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
  createTooltipController,
};
export type { TooltipUI, ButtonUI };
