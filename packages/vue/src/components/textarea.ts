import {
  Textarea as UITextarea,
  createInputController,
} from "@ui-sdk/vue/textarea";
import { cn, type ClassValue } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type PropType,
} from "vue";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/textarea";

type TextareaSize = NonNullable<VariantProps<typeof theme>["size"]>;
type TextareaUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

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

const Textarea = defineComponent({
  name: "Textarea",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<TextareaSize>,
      default: undefined,
    },
    ui: {
      type: Object as PropType<TextareaUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme({ size: props.size });

      return h("span", { class: styles.root() }, [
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
}) as unknown as StyledComponent<
  typeof UITextarea,
  { size?: TextareaSize; ui?: TextareaUI }
>;

export { Textarea, createInputController };
export type { TextareaSize, TextareaUI };
