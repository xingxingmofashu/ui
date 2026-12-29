"use client";

import {
  Radio as UIRadio,
  RadioGroup as UIRadioGroup,
  RadioIndicator as UIRadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/react/radio";
import { type RadioGroupOptions } from "@ui-sdk/core/radio";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/radio";

type RadioSize = NonNullable<VariantProps<typeof theme>["size"]>;

type UIRadioGroupProps = React.ComponentProps<typeof UIRadioGroup>;
type RadioGroupProps<T extends string = string> = Omit<
  UIRadioGroupProps,
  "defaultValue" | "onValueChange" | "value" | "className" | "style"
> & {
  /** Controlled checked value. */
  value?: RadioGroupOptions<T>["value"];
  /** Checked value at first, when uncontrolled. */
  defaultValue?: RadioGroupOptions<T>["defaultValue"];
  /** Called when the checked value wants to change. */
  onValueChange?: RadioGroupOptions<T>["onValueChange"];
  /** Tailwind classes merged into the radio group. */
  className?: ClassValue;
  /** Inline styles forwarded to the radio group. */
  style?: UIRadioGroupProps["style"];
};

function RadioGroup<T extends string = string>({
  className,
  style,
  ...props
}: RadioGroupProps<T>) {
  return (
    <UIRadioGroup
      {...(props as React.ComponentProps<typeof UIRadioGroup>)}
      style={style}
      className={cn(theme().group(), className)}
    />
  );
}

type UIRadioProps = React.ComponentProps<typeof UIRadio>;
type RadioProps = Omit<UIRadioProps, "className" | "size" | "style"> & {
  /** Tailwind classes merged into the radio. */
  className?: ClassValue;
  /** Inline styles forwarded to the radio. */
  style?: UIRadioProps["style"];
  /** Visual size variant. */
  size?: RadioSize;
};

function Radio({ className, size, style, ...props }: RadioProps) {
  const styles = theme({ size });

  return (
    <UIRadio
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    />
  );
}

type UIRadioIndicatorProps = React.ComponentProps<typeof UIRadioIndicator>;
type RadioIndicatorProps = Omit<
  UIRadioIndicatorProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the indicator. */
  className?: ClassValue;
  /** Inline styles forwarded to the indicator. */
  style?: UIRadioIndicatorProps["style"];
};

function RadioIndicator({ className, style, ...props }: RadioIndicatorProps) {
  return (
    <UIRadioIndicator
      {...props}
      style={style}
      className={cn(theme().indicator(), className)}
    />
  );
}

export { Radio, RadioGroup, RadioIndicator, createRadioGroupController };
export type {
  RadioGroupProps,
  RadioIndicatorProps,
  RadioProps,
  RadioSize,
};
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorState,
  RadioState,
} from "@ui-sdk/core/radio";
