"use client";

import { Button as UIButton } from "@ui-sdk/react/button";
import { cn } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "../internal/tv";
import {
  resolveClassName,
  type StateClassName,
  type StateOfClassName,
} from "../shared/class-name";
import theme from "../theme/button";

type ButtonTheme = ComponentConfig<typeof theme>;
type SDKButtonProps = React.ComponentProps<typeof UIButton>;
type ButtonClassNameState = StateOfClassName<SDKButtonProps["className"]>;

type ButtonProps = Omit<
  SDKButtonProps,
  "children" | "className" | "style"
> &
  VariantProps<typeof theme> & {
    /** Visible content, or a function of the button state. */
    children?: SDKButtonProps["children"];
    /** Decorative icon rendered before the label. */
    leadingIcon?: React.ReactNode;
    /** Decorative icon rendered after the label. */
    trailingIcon?: React.ReactNode;
    /** Tailwind classes merged into the button. */
    className?: StateClassName<ButtonClassNameState>;
    /** Inline styles forwarded to the button. */
    style?: SDKButtonProps["style"];
    /** Tailwind classes for internal decoration slots. */
    ui?: Pick<ButtonTheme["slots"], "glass" | "overlay">;
    size?: VariantProps<typeof theme>["size"];
  };

function Button({
  children,
  className,
  leadingIcon,
  size,
  style,
  trailingIcon,
  ui,
  ...props
}: ButtonProps) {
  const styles = theme({ size });

  return (
    <UIButton
      {...props}
      style={style}
      className={resolveClassName(styles.root(), className)}
    >
      {(state) => {
        const content =
          typeof children === "function" ? children(state) : children;

        return (
          <span data-ui-slot="base" className={styles.base()}>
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

            {leadingIcon ? (
              <span
                aria-hidden="true"
                data-ui-slot="leading-icon"
                className={styles.leadingIcon()}
              >
                {leadingIcon}
              </span>
            ) : null}

            {content !== undefined && content !== null && content !== false ? (
              <span data-ui-slot="label" className={styles.label()}>
                {content}
              </span>
            ) : null}

            {trailingIcon ? (
              <span
                aria-hidden="true"
                data-ui-slot="trailing-icon"
                className={styles.trailingIcon()}
              >
                {trailingIcon}
              </span>
            ) : null}
          </span>
        );
      }}
    </UIButton>
  );
}

export { Button };
export type { ButtonProps };
export type {
  ButtonActionDetails,
  ButtonApi,
  ButtonOptions,
  ButtonPrimitive,
  ButtonState,
} from "@ui-sdk/core/button";
