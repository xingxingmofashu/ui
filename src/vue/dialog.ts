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
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
  type VNode,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "../internal/tv";
import buttonTheme from "../theme/button";
import theme from "../theme/dialog";
import { themedPart, type StyledComponent } from "./styled";

type DialogTheme = ComponentConfig<typeof theme>;
type ButtonTheme = ComponentConfig<typeof buttonTheme>;
type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type DialogUi = Pick<DialogTheme["slots"], "glass" | "overlay">;
type ButtonUi = Pick<ButtonTheme["slots"], "glass" | "overlay">;

type SlotProps = Record<string, unknown>;

const Dialog = UIDialog;

const DialogBackdrop = themedPart({
  name: "DialogBackdrop",
  component: UIDialogBackdrop,
  theme: () => theme().backdrop(),
});

const DialogViewport = themedPart({
  name: "DialogViewport",
  component: UIDialogViewport,
  theme: () => theme().viewport(),
});

const DialogTitle = themedPart({
  name: "DialogTitle",
  component: UIDialogTitle,
  theme: () => theme().title(),
});

const DialogDescription = themedPart({
  name: "DialogDescription",
  component: UIDialogDescription,
  theme: () => theme().description(),
});

const DialogShortcut = themedPart({
  name: "DialogShortcut",
  component: UIDialogShortcut,
  theme: () => "text-xs opacity-60",
});

const DialogContent = defineComponent({
  name: "DialogContent",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<DialogUi>,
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
          ...(defaultSlot?.(slotProps) ?? []),
        ],
      };

      return h(
        UIDialogContent,
        {
          ...attrs,
          class: cn(
            styles.popup(),
            styles.content(),
            normalizeClass(attrs.class),
          ),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<typeof UIDialogContent, { ui?: DialogUi }>;

function buttonSlots(
  slots: Record<string, ((props?: SlotProps) => VNode[]) | undefined>,
  props: { size?: ButtonSize; ui?: ButtonUi },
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
      type: Object as PropType<ButtonUi>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = buttonTheme({ size: props.size });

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
  { size?: ButtonSize; ui?: ButtonUi }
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
      type: Object as PropType<ButtonUi>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = buttonTheme({ size: props.size });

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
  { size?: ButtonSize; ui?: ButtonUi }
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
export type { DialogUi, ButtonUi };
