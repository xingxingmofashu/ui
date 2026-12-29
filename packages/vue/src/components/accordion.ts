import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
} from "@ui-sdk/vue/accordion";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/accordion";

const Accordion = defineComponent<typeof UIAccordion>({
  name: "Accordion",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIAccordion,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        {
          ...otherSlots,
          default: (slotProps: Record<string, unknown>) => [
            h(
              "span",
              {
                "aria-hidden": "true",
                "data-ui-slot": "glass",
                class: styles.glass(),
              },
              [
                h("span", {
                  "aria-hidden": "true",
                  "data-ui-slot": "overlay",
                  class: styles.overlay(),
                }),
              ],
            ),
            defaultSlot?.(slotProps),
          ],
        },
      );
    };
  },
});

const AccordionItem = defineComponent<typeof UIAccordionItem>({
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
});

const AccordionHeader = defineComponent<typeof UIAccordionHeader>({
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
});

const AccordionTrigger = defineComponent<typeof UIAccordionTrigger>({
  name: "AccordionTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAccordionTrigger,
        {
          ...attrs,
          class: cn(styles.trigger(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const AccordionPanel = defineComponent<typeof UIAccordionPanel>({
  name: "AccordionPanel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAccordionPanel,
        {
          ...attrs,
          class: cn(styles.panel(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
};
export * from "@ui-sdk/vue/accordion";
