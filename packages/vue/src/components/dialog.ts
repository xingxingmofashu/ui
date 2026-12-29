import {
  Dialog,
  DialogBackdrop as UIDialogBackdrop,
  DialogClose as UIDialogClose,
  DialogContent as UIDialogContent,
  DialogDescription as UIDialogDescription,
  DialogShortcut as UIDialogShortcut,
  DialogTitle as UIDialogTitle,
  DialogTrigger as UIDialogTrigger,
  DialogViewport as UIDialogViewport,
} from "@ui-sdk/vue/dialog";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/dialog";

const DialogBackdrop = defineComponent<typeof UIDialogBackdrop>({
  name: "DialogBackdrop",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIDialogBackdrop,
        {
          ...attrs,
          class: cn(styles.backdrop(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const DialogViewport = defineComponent<typeof UIDialogViewport>({
  name: "DialogViewport",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIDialogViewport,
        {
          ...attrs,
          class: cn(styles.viewport(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const DialogContent = defineComponent<typeof UIDialogContent>({
  name: "DialogContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIDialogContent,
        {
          ...attrs,
          class: cn(styles.popup(), normalizeClass(attrs.class)),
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

const DialogTitle = defineComponent<typeof UIDialogTitle>({
  name: "DialogTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIDialogTitle,
        {
          ...attrs,
          class: cn(styles.title(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const DialogDescription = defineComponent<typeof UIDialogDescription>({
  name: "DialogDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIDialogDescription,
        {
          ...attrs,
          class: cn(styles.description(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const DialogTrigger = defineComponent<typeof UIDialogTrigger>({
  name: "DialogTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIDialogTrigger, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIDialogTrigger,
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

const DialogClose = defineComponent<typeof UIDialogClose>({
  name: "DialogClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIDialogClose, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIDialogClose,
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

const DialogShortcut = defineComponent<typeof UIDialogShortcut>({
  name: "DialogShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIDialogShortcut,
        {
          ...attrs,
          class: cn(styles.shortcut(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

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
};
export * from "@ui-sdk/vue/dialog";
