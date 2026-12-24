import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/vue/accordion";
import { cn, type ClassValue } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
  type VNode,
  type VNodeChild,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "@xingxingmofashu/ui/shared/tv";
import theme from "@xingxingmofashu/ui/theme/accordion";

type AccordionTheme = ComponentConfig<typeof theme>;
type AccordionSize = NonNullable<VariantProps<typeof theme>["size"]>;
type AccordionUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};
type TriggerUI = Partial<
  Pick<AccordionTheme["slots"], "indicator" | "indicatorIcon">
>;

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

type SlotProps = Record<string, unknown>;

const Accordion = defineComponent({
  name: "Accordion",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<AccordionSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<AccordionUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });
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
        UIAccordion,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIAccordion,
  { size?: AccordionSize; ui?: AccordionUI }
>;

const AccordionItem = defineComponent({
  name: "AccordionItem",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAccordionItem,
        {
          ...attrs,
          class: cn(styles.item(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as typeof UIAccordionItem;

const AccordionHeader = defineComponent({
  name: "AccordionHeader",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAccordionHeader,
        {
          ...attrs,
          class: cn(styles.header(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
}) as unknown as typeof UIAccordionHeader;

const AccordionTrigger = defineComponent({
  name: "AccordionTrigger",
  inheritAttrs: false,
  props: {
    indicator: {
      default: undefined,
    },
    ui: {
      type: Object as PropType<TriggerUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      const indicator =
        props.indicator === false
          ? null
          : h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "indicator",
                class: cn(styles.indicator(), props.ui?.indicator),
              },
              props.indicator === undefined
                ? [
                    h("span", {
                      "aria-hidden": "true",
                      "data-ui-slot": "indicator-icon",
                      class: cn(
                        "ui-icon-plus",
                        styles.indicatorIcon(),
                        props.ui?.indicatorIcon,
                      ),
                    }),
                  ]
                : [props.indicator as VNodeChild],
            );

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => {
          const content = defaultSlot?.(slotProps) ?? [];

          return [
            ...(content.length > 0
              ? [
                  h(
                    "span",
                    { "data-ui-slot": "title", class: styles.title() },
                    content,
                  ),
                ]
              : []),
            ...(indicator ? [indicator] : []),
          ];
        },
      };

      return h(
        UIAccordionTrigger,
        {
          ...attrs,
          class: cn(styles.trigger(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as StyledComponent<
  typeof UIAccordionTrigger,
  { indicator?: VNodeChild | false; ui?: TriggerUI }
>;

const AccordionPanel = defineComponent({
  name: "AccordionPanel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => [
          h(
            "div",
            { "data-ui-slot": "panel-content", class: styles.panelContent() },
            defaultSlot?.(slotProps) ?? [],
          ),
        ],
      };

      return h(
        UIAccordionPanel,
        {
          ...attrs,
          class: cn(styles.panel(), normalizeClass(attrs.class)),
        },
        mergedSlots,
      );
    };
  },
}) as unknown as typeof UIAccordionPanel;

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  createAccordionController,
};
export type { AccordionSize, AccordionUI, TriggerUI };
