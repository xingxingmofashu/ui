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
type InputUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type UIInputProps = React.ComponentProps<typeof UIInput>;
type UIInputGroupProps = React.ComponentProps<typeof UIInputGroup>;
type UIInputClearProps = React.ComponentProps<typeof UIInputClear>;

type InputProps = Omit<UIInputProps, "className" | "size" | "style"> & {
  /** Tailwind classes merged into the input. */
  className?: ClassValue;
  /** Inline styles forwarded to the input. */
  style?: UIInputProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: InputUI;
  /** Visual size variant. */
  size?: InputSize;
};

function Input({ className, size, style, ui, ...props }: InputProps) {
  const styles = theme({ size });

  return (
    <span className={styles.root()}>
      <span
        aria-hidden="true"
        data-ui-slot="glass"
        className={cn(styles.glass(), ui?.glass)}
      >
        <span
          aria-hidden="true"
          data-ui-slot="overlay"
          className={cn(styles.overlay(), ui?.overlay)}
        />
      </span>
      <UIInput
        {...props}
        style={style}
        className={cn(styles.input(), className)}
      />
    </span>
  );
}

type InputGroupProps = Omit<
  UIInputGroupProps,
  "children" | "className" | "style"
> & {
  /** Group content, or a function of the input group state. */
  children?: UIInputGroupProps["children"];
  /** Tailwind classes merged into the input group. */
  className?: ClassValue;
  /** Inline styles forwarded to the input group. */
  style?: UIInputGroupProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: InputUI;
  /** Visual size variant. */
  size?: InputSize;
};

function InputGroup({
  children,
  className,
  size,
  style,
  ui,
  ...props
}: InputGroupProps) {
  const styles = theme({ size });

  return (
    <UIInputGroup
      {...props}
      style={style}
      className={cn(styles.group(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={cn(styles.groupGlass(), ui?.glass)}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={cn(styles.groupOverlay(), ui?.overlay)}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIInputGroup>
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
export type { InputClearProps, InputGroupProps, InputProps, InputSize, InputUI };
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
