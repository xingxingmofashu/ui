import {
  AlertDialog as UIAlertDialog,
  AlertDialogBackdrop as UIAlertDialogBackdrop,
  AlertDialogClose as UIAlertDialogClose,
  AlertDialogContent as UIAlertDialogContent,
  AlertDialogDescription as UIAlertDialogDescription,
  AlertDialogShortcut as UIAlertDialogShortcut,
  AlertDialogTitle as UIAlertDialogTitle,
  AlertDialogTrigger as UIAlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/vue/alert-dialog";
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
import theme from "@xingxingmofashu/ui/theme/alert-dialog";

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type AlertDialogUI = {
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

const AlertDialog = UIAlertDialog;
const AlertDialogBackdrop = styledPart(
  "AlertDialogBackdrop",
  UIAlertDialogBackdrop,
  () => theme().backdrop(),
);
const AlertDialogTitle = styledPart(
  "AlertDialogTitle",
  UIAlertDialogTitle,
  () => theme().title(),
);
const AlertDialogDescription = styledPart(
  "AlertDialogDescription",
  UIAlertDialogDescription,
  () => theme().description(),
);
const AlertDialogShortcut = styledPart(
  "AlertDialogShortcut",
  UIAlertDialogShortcut,
  () => theme().shortcut(),
);

const AlertDialogContent = defineComponent({
  name: "AlertDialogContent",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<AlertDialogUI>,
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
        UIAlertDialogContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIAlertDialogContent,
  { ui?: AlertDialogUI }
>;

const AlertDialogTrigger = defineComponent({
  name: "AlertDialogTrigger",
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
        return h(UIAlertDialogTrigger, attrs, slots);
      }

      return h(
        UIAlertDialogTrigger,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIAlertDialogTrigger,
  { size?: ButtonSize; ui?: ButtonUI }
>;

const AlertDialogClose = defineComponent({
  name: "AlertDialogClose",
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
        return h(UIAlertDialogClose, attrs, slots);
      }

      return h(
        UIAlertDialogClose,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        buttonSlots(slots, props),
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIAlertDialogClose,
  { size?: ButtonSize; ui?: ButtonUI }
>;

export {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
};
export type { AlertDialogUI, ButtonUI };
