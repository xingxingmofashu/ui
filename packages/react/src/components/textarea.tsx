"use client";

import {
  Textarea as UITextarea,
  createInputController,
} from "@ui-sdk/react/textarea";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import theme from "@xingxingmofashu/ui/theme/textarea";

type TextareaSize = NonNullable<VariantProps<typeof theme>["size"]>;
type TextareaUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type UITextareaProps = React.ComponentProps<typeof UITextarea>;
type TextareaProps = Omit<
  UITextareaProps,
  "className" | "size" | "style"
> & {
  /** Tailwind classes merged into the textarea. */
  className?: ClassValue;
  /** Inline styles forwarded to the textarea. */
  style?: UITextareaProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: TextareaUI;
  /** Visual size variant. */
  size?: TextareaSize;
};

function Textarea({ className, size, style, ui, ...props }: TextareaProps) {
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
      <UITextarea
        {...props}
        style={style}
        className={cn(styles.textarea(), className)}
      />
    </span>
  );
}

export { Textarea, createInputController };
export type { TextareaProps, TextareaSize, TextareaUI };
export type {
  InputController,
  InputGroupOptions,
  InputGroupPrimitive,
  InputGroupState,
  InputOptions,
  InputPrimitive,
  InputState,
  InputValueChangeReason,
  TextareaOptions,
  TextareaPrimitive,
  TextareaState,
  TextareaSubmitDetails,
} from "@ui-sdk/core/input";
