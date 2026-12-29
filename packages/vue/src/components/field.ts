import {
  Field as UIField,
  FieldControl as UIFieldControl,
  FieldDescription as UIFieldDescription,
  FieldError as UIFieldError,
  FieldGroup as UIFieldGroup,
  FieldLabel as UIFieldLabel,
  FieldLegend as UIFieldLegend,
  FieldSet as UIFieldSet,
} from "@ui-sdk/vue/field";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/field";

const Field = defineComponent<typeof UIField>({
  name: "Field",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIField,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldLabel = defineComponent<typeof UIFieldLabel>({
  name: "FieldLabel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldLabel,
        {
          ...attrs,
          class: cn(styles.label(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldDescription = defineComponent<typeof UIFieldDescription>({
  name: "FieldDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldDescription,
        {
          ...attrs,
          class: cn(styles.description(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldError = defineComponent<typeof UIFieldError>({
  name: "FieldError",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldError,
        {
          ...attrs,
          class: cn(styles.error(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldControl = defineComponent<typeof UIFieldControl>({
  name: "FieldControl",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldControl,
        {
          ...attrs,
          class: cn(styles.control(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldSet = defineComponent<typeof UIFieldSet>({
  name: "FieldSet",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldSet,
        {
          ...attrs,
          class: cn(styles.set(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldLegend = defineComponent<typeof UIFieldLegend>({
  name: "FieldLegend",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldLegend,
        {
          ...attrs,
          class: cn(styles.legend(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const FieldGroup = defineComponent<typeof UIFieldGroup>({
  name: "FieldGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UIFieldGroup,
        {
          ...attrs,
          class: cn(styles.group(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
};
export * from "@ui-sdk/vue/field";
