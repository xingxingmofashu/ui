"use client";

import {
  Switch as UISwitch,
  SwitchThumb as UISwitchThumb,
  createSwitchController,
} from "@ui-sdk/react/switch";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/switch";

type SwitchSize = NonNullable<VariantProps<typeof theme>["size"]>;

type UISwitchProps = React.ComponentProps<typeof UISwitch>;
type SwitchProps = Omit<UISwitchProps, "className" | "size" | "style"> & {
  /** Tailwind classes merged into the switch. */
  className?: ClassValue;
  /** Inline styles forwarded to the switch. */
  style?: UISwitchProps["style"];
  /** Visual size variant. */
  size?: SwitchSize;
};

function Switch({ className, size, style, ...props }: SwitchProps) {
  const styles = theme({ size });

  return (
    <UISwitch
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    />
  );
}

type UISwitchThumbProps = React.ComponentProps<typeof UISwitchThumb>;
type SwitchThumbProps = Omit<UISwitchThumbProps, "className" | "style"> & {
  /** Tailwind classes merged into the thumb. */
  className?: ClassValue;
  /** Inline styles forwarded to the thumb. */
  style?: UISwitchThumbProps["style"];
};

function SwitchThumb({ className, style, ...props }: SwitchThumbProps) {
  return (
    <UISwitchThumb
      {...props}
      style={style}
      className={cn(theme().thumb(), className)}
    />
  );
}

export { Switch, SwitchThumb, createSwitchController };
export type { SwitchProps, SwitchSize, SwitchThumbProps };
export type {
  SwitchApi,
  SwitchCheckedChangeReason,
  SwitchController,
  SwitchOptions,
  SwitchPrimitive,
  SwitchState,
  SwitchThumbState,
} from "@ui-sdk/core/switch";
