"use client";

import {
  AlertDialog as UIAlertDialog,
  AlertDialogBackdrop as UIAlertDialogBackdrop,
  AlertDialogClose as UIAlertDialogClose,
  AlertDialogContent as UIAlertDialogContent,
  AlertDialogDescription as UIAlertDialogDescription,
  AlertDialogShortcut as UIAlertDialogShortcut,
  AlertDialogTitle as UIAlertDialogTitle,
  AlertDialogTrigger as UIAlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/react/alert-dialog";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/alert-dialog";

type GlassUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;
type AlertDialogProps = React.ComponentProps<typeof UIAlertDialog>;

type UIAlertDialogBackdropProps = React.ComponentProps<
  typeof UIAlertDialogBackdrop
>;
type AlertDialogBackdropProps = Omit<
  UIAlertDialogBackdropProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIAlertDialogBackdropProps["style"];
};

function AlertDialogBackdrop({
  className,
  style,
  ...props
}: AlertDialogBackdropProps) {
  return (
    <UIAlertDialogBackdrop
      {...props}
      style={style}
      className={cn(theme().backdrop(), className)}
    />
  );
}

type UIAlertDialogContentProps = React.ComponentProps<
  typeof UIAlertDialogContent
>;
type AlertDialogContentProps = Omit<
  UIAlertDialogContentProps,
  "children" | "className" | "style"
> & {
  children?: UIAlertDialogContentProps["children"];
  className?: ClassValue;
  style?: UIAlertDialogContentProps["style"];
  ui?: GlassUI;
};

function AlertDialogContent({
  children,
  className,
  style,
  ui,
  ...props
}: AlertDialogContentProps) {
  const styles = theme();

  return (
    <UIAlertDialogContent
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
    </UIAlertDialogContent>
  );
}

type UIAlertDialogTitleProps = React.ComponentProps<typeof UIAlertDialogTitle>;
type AlertDialogTitleProps = Omit<
  UIAlertDialogTitleProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIAlertDialogTitleProps["style"];
};

function AlertDialogTitle({
  className,
  style,
  ...props
}: AlertDialogTitleProps) {
  return (
    <UIAlertDialogTitle
      {...props}
      style={style}
      className={cn(theme().title(), className)}
    />
  );
}

type UIAlertDialogDescriptionProps = React.ComponentProps<
  typeof UIAlertDialogDescription
>;
type AlertDialogDescriptionProps = Omit<
  UIAlertDialogDescriptionProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIAlertDialogDescriptionProps["style"];
};

function AlertDialogDescription({
  className,
  style,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <UIAlertDialogDescription
      {...props}
      style={style}
      className={cn(theme().description(), className)}
    />
  );
}

type UIAlertDialogShortcutProps = React.ComponentProps<
  typeof UIAlertDialogShortcut
>;
type AlertDialogShortcutProps = Omit<
  UIAlertDialogShortcutProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIAlertDialogShortcutProps["style"];
};

function AlertDialogShortcut({
  className,
  style,
  ...props
}: AlertDialogShortcutProps) {
  return (
    <UIAlertDialogShortcut
      {...props}
      style={style}
      className={cn(theme().shortcut(), className)}
    />
  );
}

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

type UIAlertDialogTriggerProps = React.ComponentProps<
  typeof UIAlertDialogTrigger
>;
type AlertDialogTriggerProps = Omit<
  UIAlertDialogTriggerProps,
  "children" | "className" | "style"
> & {
  children?: UIAlertDialogTriggerProps["children"];
  className?: ClassValue;
  style?: UIAlertDialogTriggerProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function AlertDialogTrigger({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: AlertDialogTriggerProps) {
  const styles = buttonTheme({ size });

  if (render) {
    return (
      <UIAlertDialogTrigger
        {...props}
        render={render}
        style={style}
        className={className ? cn(className) : undefined}
      >
        {children}
      </UIAlertDialogTrigger>
    );
  }

  return (
    <UIAlertDialogTrigger
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <ButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </ButtonSurface>
      )}
    </UIAlertDialogTrigger>
  );
}

type UIAlertDialogCloseProps = React.ComponentProps<typeof UIAlertDialogClose>;
type AlertDialogCloseProps = Omit<
  UIAlertDialogCloseProps,
  "children" | "className" | "style"
> & {
  children?: UIAlertDialogCloseProps["children"];
  className?: ClassValue;
  style?: UIAlertDialogCloseProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function AlertDialogClose({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: AlertDialogCloseProps) {
  const styles = buttonTheme({ size });

  if (render) {
    return (
      <UIAlertDialogClose
        {...props}
        render={render}
        style={style}
        className={className ? cn(className) : undefined}
      >
        {children}
      </UIAlertDialogClose>
    );
  }

  return (
    <UIAlertDialogClose
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <ButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </ButtonSurface>
      )}
    </UIAlertDialogClose>
  );
}

function AlertDialog(props: AlertDialogProps) {
  return <UIAlertDialog {...props} />;
}

export {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
};
export type {
  AlertDialogBackdropProps,
  AlertDialogCloseProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogProps,
  AlertDialogShortcutProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
};
export type {
  AlertDialogBackdropState,
  AlertDialogCloseActionDetails,
  AlertDialogCloseState,
  AlertDialogContentState,
  AlertDialogController,
  AlertDialogOpenChangeReason,
  AlertDialogOptions,
  AlertDialogPayloadChangeReason,
  AlertDialogPrimitive,
  AlertDialogShortcutState,
  AlertDialogTriggerState,
  ConfirmEntry,
  ConfirmOptions,
} from "@ui-sdk/core/alert-dialog";
