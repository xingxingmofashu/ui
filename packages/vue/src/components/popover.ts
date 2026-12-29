import {
  Popover as UIPopover,
  PopoverArrow as UIPopoverArrow,
  PopoverClose as UIPopoverClose,
  PopoverContent as UIPopoverContent,
  PopoverDescription as UIPopoverDescription,
  PopoverShortcut as UIPopoverShortcut,
  PopoverTitle as UIPopoverTitle,
  PopoverTrigger as UIPopoverTrigger,
  createPopoverController,
} from "@ui-sdk/vue/popover";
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
import theme from "@xingxingmofashu/ui/theme/popover";

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type PopoverUI = {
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

const Popover = UIPopover;
const PopoverTitle = styledPart(
  "PopoverTitle",
  UIPopoverTitle,
  () => theme().title(),
);
const PopoverDescription = styledPart(
  "PopoverDescription",
  UIPopoverDescription,
  () => theme().description(),
);
const PopoverArrow = styledPart(
  "PopoverArrow",
  UIPopoverArrow,
  () => theme().arrow(),
);
const PopoverShortcut = styledPart(
  "PopoverShortcut",
  UIPopoverShortcut,
  () => theme().shortcut(),
);

const PopoverContent = defineComponent({
  name: "PopoverContent",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<PopoverUI>,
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
        UIPopoverContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIPopoverContent, { ui?: PopoverUI }>;

const PopoverTrigger = defineComponent({
  name: "PopoverTrigger",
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
        return h(UIPopoverTrigger, attrs, slots);
      }

      return h(
        UIPopoverTrigger,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIPopoverTrigger,
  { size?: ButtonSize; ui?: ButtonUI }
>;

const PopoverClose = defineComponent({
  name: "PopoverClose",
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
        return h(UIPopoverClose, attrs, slots);
      }

      return h(
        UIPopoverClose as unknown as Component,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIPopoverClose,
  { size?: ButtonSize; ui?: ButtonUI }
>;

export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
};
export type { PopoverUI, ButtonUI };
