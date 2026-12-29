import {
  Switch as UISwitch,
  SwitchThumb as UISwitchThumb,
} from "@ui-sdk/vue/switch";
import { cn } from "cn";
import { defineComponent, h, normalizeClass } from "vue";

import theme from "@xingxingmofashu/ui/theme/switch";

const Switch = defineComponent<typeof UISwitch>({
  name: "Switch",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UISwitch,
        {
          ...attrs,
          class: cn(styles.root(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

const SwitchThumb = defineComponent<typeof UISwitchThumb>({
  name: "SwitchThumb",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const styles = theme();

      return h(
        UISwitchThumb,
        {
          ...attrs,
          class: cn(styles.thumb(), normalizeClass(attrs.class)),
        },
        slots,
      );
    };
  },
});

export { Switch, SwitchThumb };
export * from "@ui-sdk/vue/switch";
