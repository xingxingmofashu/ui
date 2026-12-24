import {
  Dialog as UIDialog,
  DialogBackdrop as UIDialogBackdrop,
  DialogClose as UIDialogClose,
  DialogContent as UIDialogContent,
  DialogDescription as UIDialogDescription,
  DialogShortcut as UIDialogShortcut,
  DialogTitle as UIDialogTitle,
  DialogTrigger as UIDialogTrigger,
  DialogViewport as UIDialogViewport,
  createDialogController,
} from "@ui-sdk/vue/dialog";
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
import theme from "@xingxingmofashu/ui/theme/dialog";

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type DialogUI = {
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

const Dialog = UIDialog;

const DialogBackdrop = styledPart(
  "DialogBackdrop",
  UIDialogBackdrop,
  () => theme().backdrop(),
);

const DialogViewport = styledPart(
  "DialogViewport",
  UIDialogViewport,
  () => theme().viewport(),
);

const DialogTitle = styledPart(
  "DialogTitle",
  UIDialogTitle,
  () => theme().title(),
);

const DialogDescription = styledPart(
  "DialogDescription",
  UIDialogDescription,
  () => theme().description(),
);

const DialogShortcut = styledPart(
  "DialogShortcut",
  UIDialogShortcut,
  () => theme().shortcut(),
);

const DialogContent = defineComponent({
  name: "DialogContent",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<DialogUI>,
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
        UIDialogContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIDialogContent, { ui?: DialogUI }>;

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

const DialogTrigger = defineComponent({
  name: "DialogTrigger",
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
        return h(UIDialogTrigger, attrs, slots);
      }

      return h(
        UIDialogTrigger,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIDialogTrigger,
  { size?: ButtonSize; ui?: ButtonUI }
>;

const DialogClose = defineComponent({
  name: "DialogClose",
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
        return h(UIDialogClose, attrs, slots);
      }

      return h(
        UIDialogClose,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIDialogClose,
  { size?: ButtonSize; ui?: ButtonUI }
>;

export {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  createDialogController,
};
export type { DialogUI, ButtonUI };
