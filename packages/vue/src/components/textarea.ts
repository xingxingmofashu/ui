import { Textarea as UITextarea } from "@ui-sdk/vue/textarea";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/textarea";

const Textarea = defineComponent<typeof UITextarea>({
  name: "Textarea",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h("span", { class: styles.root() }, [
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
        h(
          UITextarea,
          {
            ...attrs,
            class: cn(styles.textarea(), normalizeClass(attrs.class)),
          },
          slots,
        ),
      ]);
    };
  },
});

export { Textarea };
export * from "@ui-sdk/vue/textarea";
