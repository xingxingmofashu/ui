import {
  Field as UIField,
  FieldControl as UIFieldControl,
  FieldDescription as UIFieldDescription,
  FieldError as UIFieldError,
  FieldGroup as UIFieldGroup,
  FieldLabel as UIFieldLabel,
  FieldLegend as UIFieldLegend,
  FieldSet as UIFieldSet,
  useFieldControl,
} from "@ui-sdk/vue/field";
import { cn, type ClassValue } from "cn";
import {
  defineComponent,
  h,
  normalizeClass,
  type Component,
  type PropType,
} from "vue";

import theme from "@xingxingmofashu/ui/theme/field";

type FieldControlUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type StyledComponent<C, ExtraProps> = C extends abstract new (
  ...args: any[]
) => infer Instance
  ? new (...args: any[]) => Omit<Instance, "$props" | "$slots"> & {
      $props: (Instance extends { $props: infer Props } ? Props : {}) &
        ExtraProps;
      $slots: Instance extends { $slots: infer Slots } ? Slots : {};
    }
  : C;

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

const Field = styledPart("Field", UIField, () => theme().root());
const FieldLabel = styledPart("FieldLabel", UIFieldLabel, () => theme().label());
const FieldDescription = styledPart(
  "FieldDescription",
  UIFieldDescription,
  () => theme().description(),
);
const FieldError = styledPart("FieldError", UIFieldError, () => theme().error());
const FieldSet = styledPart("FieldSet", UIFieldSet, () => theme().set());
const FieldLegend = styledPart(
  "FieldLegend",
  UIFieldLegend,
  () => theme().legend(),
);
const FieldGroup = styledPart("FieldGroup", UIFieldGroup, () => theme().group());

const FieldControl = defineComponent({
  name: "FieldControl",
  inheritAttrs: false,
  props: {
    ui: {
      type: Object as PropType<FieldControlUI>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h("span", { class: styles.controlRoot() }, [
        h(
          "span",
          {
            "aria-hidden": "true",
            "data-ui-slot": "glass",
            class: cn(styles.controlGlass(), props.ui?.glass),
          },
          [
            h("span", {
              "aria-hidden": "true",
              "data-ui-slot": "overlay",
              class: cn(styles.controlOverlay(), props.ui?.overlay),
            }),
          ],
        ),
        h(
          UIFieldControl,
          {
            ...attrs,
            class: cn(styles.control(), normalizeClass(attrs.class)),
          },
          slots,
        ),
      ]);
    };
  },
}) as unknown as StyledComponent<
  typeof UIFieldControl,
  { ui?: FieldControlUI }
>;

export {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
};
export type { FieldControlUI };
