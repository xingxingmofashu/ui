"use client";

import {
  Switch as UISwitch,
  SwitchThumb as UISwitchThumb,
} from "@ui-sdk/react/switch";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/switch";

function mergeClassName<State>(
  themeClass: string,
  className: ClassValue | ((state: State) => string | undefined) | undefined,
) {
  return (state: State) =>
    cn(
      themeClass,
      typeof className === "function"
        ? (className as (state: State) => string | undefined)(state)
        : className,
    );
}

function Switch({ className, ...props }: React.ComponentProps<typeof UISwitch>) {
  const styles = theme();

  return (
    <UISwitch
      {...props}
      className={mergeClassName(styles.root(), className)}
    />
  );
}

function SwitchThumb({
  className,
  ...props
}: React.ComponentProps<typeof UISwitchThumb>) {
  const styles = theme();

  return (
    <UISwitchThumb
      {...props}
      className={mergeClassName(styles.thumb(), className)}
    />
  );
}

export { Switch, SwitchThumb };
export * from "@ui-sdk/react/switch";
