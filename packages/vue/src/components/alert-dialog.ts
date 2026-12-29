import {
  AlertDialog,
  AlertDialogBackdrop as UIAlertDialogBackdrop,
  AlertDialogClose as UIAlertDialogClose,
  AlertDialogContent as UIAlertDialogContent,
  AlertDialogDescription as UIAlertDialogDescription,
  AlertDialogShortcut as UIAlertDialogShortcut,
  AlertDialogTitle as UIAlertDialogTitle,
  AlertDialogTrigger as UIAlertDialogTrigger,
} from "@ui-sdk/vue/alert-dialog";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/alert-dialog";

const AlertDialogBackdrop = defineComponent<typeof UIAlertDialogBackdrop>({
  name: "AlertDialogBackdrop",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAlertDialogBackdrop,
        {
          ...attrs,
          class: cn(styles.backdrop(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const AlertDialogContent = defineComponent<typeof UIAlertDialogContent>({
  name: "AlertDialogContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();
      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIAlertDialogContent,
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

const AlertDialogTitle = defineComponent<typeof UIAlertDialogTitle>({
  name: "AlertDialogTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAlertDialogTitle,
        {
          ...attrs,
          class: cn(styles.title(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const AlertDialogDescription = defineComponent<typeof UIAlertDialogDescription>({
  name: "AlertDialogDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAlertDialogDescription,
        {
          ...attrs,
          class: cn(styles.description(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const AlertDialogClose = defineComponent<typeof UIAlertDialogClose>({
  name: "AlertDialogClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIAlertDialogClose, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIAlertDialogClose,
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

const AlertDialogTrigger = defineComponent<typeof UIAlertDialogTrigger>({
  name: "AlertDialogTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = buttonTheme();

      if (slots.render) {
        return h(UIAlertDialogTrigger, attrs, slots);
      }

      const { default: defaultSlot, ...otherSlots } = slots;

      return h(
        UIAlertDialogTrigger,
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

const AlertDialogShortcut = defineComponent<typeof UIAlertDialogShortcut>({
  name: "AlertDialogShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIAlertDialogShortcut,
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
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
};
export * from "@ui-sdk/vue/alert-dialog";
