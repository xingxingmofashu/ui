"use client";

import {
  Popover as UIPopover,
  PopoverArrow as UIPopoverArrow,
  PopoverClose as UIPopoverClose,
  PopoverContent as UIPopoverContent,
  PopoverDescription as UIPopoverDescription,
  PopoverShortcut as UIPopoverShortcut,
  PopoverTitle as UIPopoverTitle,
  PopoverTrigger as UIPopoverTrigger,
  createPopoverController,
} from "@ui-sdk/react/popover";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/popover";

type GlassUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type PopoverProps = React.ComponentProps<typeof UIPopover>;
type UIPopoverTriggerProps = React.ComponentProps<typeof UIPopoverTrigger>;
type UIPopoverCloseProps = React.ComponentProps<typeof UIPopoverClose>;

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

type PopoverTriggerProps = Omit<
  UIPopoverTriggerProps,
  "children" | "className" | "style"
> & {
  children?: UIPopoverTriggerProps["children"];
  className?: ClassValue;
  style?: UIPopoverTriggerProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function PopoverTrigger({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: PopoverTriggerProps) {
  const styles = buttonTheme({ size });

  if (render) {
    return (
      <UIPopoverTrigger
        {...props}
        render={render}
        style={style}
        className={className ? cn(className) : undefined}
      >
        {children}
      </UIPopoverTrigger>
    );
  }

  return (
    <UIPopoverTrigger
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <ButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </ButtonSurface>
      )}
    </UIPopoverTrigger>
  );
}

type UIPopoverContentProps = React.ComponentProps<typeof UIPopoverContent>;
type PopoverContentProps = Omit<
  UIPopoverContentProps,
  "children" | "className" | "style"
> & {
  children?: UIPopoverContentProps["children"];
  className?: ClassValue;
  style?: UIPopoverContentProps["style"];
  ui?: GlassUI;
};

function PopoverContent({
  children,
  className,
  style,
  ui,
  ...props
}: PopoverContentProps) {
  const styles = theme();

  return (
    <UIPopoverContent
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
    </UIPopoverContent>
  );
}

type UIPopoverTitleProps = React.ComponentProps<typeof UIPopoverTitle>;
type PopoverTitleProps = Omit<
  UIPopoverTitleProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIPopoverTitleProps["style"];
};

function PopoverTitle({ className, style, ...props }: PopoverTitleProps) {
  return (
    <UIPopoverTitle
      {...props}
      style={style}
      className={cn(theme().title(), className)}
    />
  );
}

type UIPopoverDescriptionProps = React.ComponentProps<
  typeof UIPopoverDescription
>;
type PopoverDescriptionProps = Omit<
  UIPopoverDescriptionProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIPopoverDescriptionProps["style"];
};

function PopoverDescription({
  className,
  style,
  ...props
}: PopoverDescriptionProps) {
  return (
    <UIPopoverDescription
      {...props}
      style={style}
      className={cn(theme().description(), className)}
    />
  );
}

type PopoverCloseProps = Omit<
  UIPopoverCloseProps,
  "children" | "className" | "style"
> & {
  children?: UIPopoverCloseProps["children"];
  className?: ClassValue;
  style?: UIPopoverCloseProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function PopoverClose({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: PopoverCloseProps) {
  const styles = buttonTheme({ size });

  if (render) {
    return (
      <UIPopoverClose
        {...props}
        render={render as never}
        style={style}
        className={className ? cn(className) : undefined}
      >
        {children}
      </UIPopoverClose>
    );
  }

  return (
    <UIPopoverClose
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <ButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </ButtonSurface>
      )}
    </UIPopoverClose>
  );
}

type UIPopoverArrowProps = React.ComponentProps<typeof UIPopoverArrow>;
type PopoverArrowProps = Omit<
  UIPopoverArrowProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIPopoverArrowProps["style"];
};

function PopoverArrow({ className, style, ...props }: PopoverArrowProps) {
  return (
    <UIPopoverArrow
      {...props}
      style={style}
      className={cn(theme().arrow(), className)}
    />
  );
}

type UIPopoverShortcutProps = React.ComponentProps<typeof UIPopoverShortcut>;
type PopoverShortcutProps = Omit<
  UIPopoverShortcutProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIPopoverShortcutProps["style"];
};

function PopoverShortcut({
  className,
  style,
  ...props
}: PopoverShortcutProps) {
  return (
    <UIPopoverShortcut
      {...props}
      style={style}
      className={cn(theme().shortcut(), className)}
    />
  );
}

function Popover(props: PopoverProps) {
  return <UIPopover {...props} />;
}

export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
};
export type {
  PopoverArrowProps,
  PopoverCloseProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverProps,
  PopoverShortcutProps,
  PopoverTitleProps,
  PopoverTriggerProps,
};
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverShortcutState,
  PopoverTriggerState,
} from "@ui-sdk/core/popover";
