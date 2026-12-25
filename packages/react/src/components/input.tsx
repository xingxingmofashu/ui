"use client";

import {
  Input as UIInput,
  InputClear as UIInputClear,
  InputGroup as UIInputGroup,
  createInputController,
} from "@ui-sdk/react/input";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/input";

type InputSize = NonNullable<VariantProps<typeof theme>["size"]>;

type UIInputProps = React.ComponentProps<typeof UIInput>;
type UIInputGroupProps = React.ComponentProps<typeof UIInputGroup>;
type UIInputClearProps = React.ComponentProps<typeof UIInputClear>;

type InputProps = Omit<UIInputProps, "className" | "size" | "style"> & {
  /** Tailwind classes merged into the input. */
  className?: ClassValue;
  /** Inline styles forwarded to the input. */
  style?: UIInputProps["style"];
  /** Visual size variant. */
  size?: InputSize;
};

function Input({ className, size, style, ...props }: InputProps) {
  const styles = theme({ size });

  return (
    <UIInput
      {...props}
      style={style}
      className={cn(styles.input(), className)}
    />
  );
}

type InputGroupProps = Omit<UIInputGroupProps, "className" | "style"> & {
  /** Tailwind classes merged into the input group. */
  className?: ClassValue;
  /** Inline styles forwarded to the input group. */
  style?: UIInputGroupProps["style"];
  /** Visual size variant. */
  size?: InputSize;
};

function InputGroup({
  className,
  size,
  style,
  ...props
}: InputGroupProps) {
  const styles = theme({ size });

  return (
    <UIInputGroup
      {...props}
      style={style}
      className={cn(styles.group(), className)}
    />
  );
}

type InputClearProps = Omit<UIInputClearProps, "className" | "style"> & {
  /** Tailwind classes merged into the clear button. */
  className?: ClassValue;
  /** Inline styles forwarded to the clear button. */
  style?: UIInputClearProps["style"];
};

function InputClear({ className, style, ...props }: InputClearProps) {
  const styles = theme();

  return (
    <UIInputClear
      {...props}
      style={style}
      className={cn(styles.clear(), className)}
    />
  );
}

export { Input, InputClear, InputGroup, createInputController };
export type { InputClearProps, InputGroupProps, InputProps };
export type {
  InputController,
  InputGroupOptions,
  InputGroupPrimitive,
  InputGroupState,
  InputOptions,
  InputPrimitive,
  InputState,
  InputValueChangeReason,
} from "@ui-sdk/core/input";
