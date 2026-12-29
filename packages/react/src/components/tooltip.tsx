"use client";

import {
  Tooltip as UITooltip,
  TooltipArrow as UITooltipArrow,
  TooltipContent as UITooltipContent,
  TooltipShortcut as UITooltipShortcut,
  TooltipTrigger as UITooltipTrigger,
  createTooltipController,
} from "@ui-sdk/react/tooltip";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/tooltip";

type GlassUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type TooltipProps = React.ComponentProps<typeof UITooltip>;
type UITooltipTriggerProps = React.ComponentProps<typeof UITooltipTrigger>;

function ButtonSurface({
  children,
  styles,
  ui,
}: {
  children?: React.ReactNode;
  styles: ReturnType<typeof buttonTheme>;
  ui?: GlassUI;
}) {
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
      {children !== undefined && children !== null && children !== false ? (
        <span data-ui-slot="label" className={styles.label()}>
          {children}
        </span>
      ) : null}
    </span>
  );
}

type TooltipTriggerProps = Omit<
  UITooltipTriggerProps,
  "children" | "className" | "style"
> & {
  children?: UITooltipTriggerProps["children"];
  className?: ClassValue;
  style?: UITooltipTriggerProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function TooltipTrigger({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: TooltipTriggerProps) {
  const styles = buttonTheme({ size });

  if (render) {
    return (
      <UITooltipTrigger
        {...props}
        render={render}
        style={style}
        className={className ? cn(className) : undefined}
      >
        {children}
      </UITooltipTrigger>
    );
  }

  return (
    <UITooltipTrigger
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <ButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </ButtonSurface>
      )}
    </UITooltipTrigger>
  );
}

type UITooltipContentProps = React.ComponentProps<typeof UITooltipContent>;
type TooltipContentProps = Omit<
  UITooltipContentProps,
  "children" | "className" | "style"
> & {
  children?: UITooltipContentProps["children"];
  className?: ClassValue;
  style?: UITooltipContentProps["style"];
  ui?: GlassUI;
};

function TooltipContent({
  children,
  className,
  style,
  ui,
  ...props
}: TooltipContentProps) {
  const styles = theme();

  return (
    <UITooltipContent
      {...props}
      style={style}
      className={cn(styles.popup(), className)}
    >
      {(state) => (
        <>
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
          <div data-ui-slot="content" className={styles.content()}>
            {typeof children === "function" ? children(state) : children}
          </div>
        </>
      )}
    </UITooltipContent>
  );
}

type UITooltipArrowProps = React.ComponentProps<typeof UITooltipArrow>;
type TooltipArrowProps = Omit<
  UITooltipArrowProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UITooltipArrowProps["style"];
};

function TooltipArrow({ className, style, ...props }: TooltipArrowProps) {
  return (
    <UITooltipArrow
      {...props}
      style={style}
      className={cn(theme().arrow(), className)}
    />
  );
}

type UITooltipShortcutProps = React.ComponentProps<typeof UITooltipShortcut>;
type TooltipShortcutProps = Omit<
  UITooltipShortcutProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UITooltipShortcutProps["style"];
};

function TooltipShortcut({
  className,
  style,
  ...props
}: TooltipShortcutProps) {
  return (
    <UITooltipShortcut
      {...props}
      style={style}
      className={cn(theme().shortcut(), className)}
    />
  );
}

function Tooltip(props: TooltipProps) {
  return <UITooltip {...props} />;
}

export {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
  createTooltipController,
};
export type {
  TooltipArrowProps,
  TooltipContentProps,
  TooltipProps,
  TooltipShortcutProps,
  TooltipTriggerProps,
};
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutState,
  TooltipTriggerState,
} from "@ui-sdk/core/tooltip";
