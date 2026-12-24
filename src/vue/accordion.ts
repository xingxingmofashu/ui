import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/vue/accordion";
import { cn } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
  type VNode,
  type VNodeChild,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "../internal/tv";
import { plusIcon } from "../shared/icons";
import theme from "../theme/accordion";
import { themedPart, type StyledComponent } from "./styled";

type AccordionTheme = ComponentConfig<typeof theme>;
type AccordionSize = NonNullable<VariantProps<typeof theme>["size"]>;
type AccordionUi = Pick<AccordionTheme["slots"], "glass" | "overlay">;
type TriggerUi = Partial<
  Pick<AccordionTheme["slots"], "indicator" | "indicatorIcon">
>;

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
      type: Object as PropType<AccordionUi>,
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
}) as unknown as StyledComponent<typeof UIAccordion, { size?: AccordionSize; ui?: AccordionUi }>;

const AccordionItem = themedPart({
  name: "AccordionItem",
  component: UIAccordionItem,
  theme: () => theme().item(),
});

const AccordionHeader = themedPart({
  name: "AccordionHeader",
  component: UIAccordionHeader,
  theme: () => theme().header(),
});

const AccordionTrigger = defineComponent({
  name: "AccordionTrigger",
  inheritAttrs: false,
  props: {
    indicator: {
      default: undefined,
    },
    ui: {
      type: Object as PropType<TriggerUi>,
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
                    h(
                      "svg",
                      {
                        "aria-hidden": "true",
                        viewBox: plusIcon.viewBox,
                        fill: plusIcon.fill,
                        stroke: plusIcon.stroke,
                        "stroke-width": plusIcon.strokeWidth,
                        "stroke-linecap": plusIcon.strokeLinecap,
                        "stroke-linejoin": plusIcon.strokeLinejoin,
                        class: cn(
                          styles.indicatorIcon(),
                          props.ui?.indicatorIcon,
                        ),
                      },
                      [h("path", { d: plusIcon.path })],
                    ),
                  ]
                : [props.indicator as VNodeChild],
            );

      const mergedSlots = {
        ...otherSlots,
        default: (slotProps: SlotProps): VNode[] => [
          ...(defaultSlot?.(slotProps) ?? []),
          ...(indicator ? [indicator] : []),
        ],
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
  { indicator?: VNodeChild | false; ui?: TriggerUi }
>;

const AccordionPanel = themedPart({
  name: "AccordionPanel",
  component: UIAccordionPanel,
  theme: () => theme().panel(),
});

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  createAccordionController,
};
export type { AccordionSize, AccordionUi, TriggerUi };
