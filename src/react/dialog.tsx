"use client";

import {
  Dialog as UIDialog,
  DialogBackdrop as UIDialogBackdrop,
  DialogClose as UIDialogClose,
  DialogContent as UIDialogContent,
  DialogDescription as UIDialogDescription,
  DialogShortcut as UIDialogShortcut,
  DialogTitle as UIDialogTitle,
  DialogTrigger as UIDialogTrigger,
  DialogViewport as UIDialogViewport,
  createDialogController,
} from "@ui-sdk/react/dialog";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import buttonTheme from "../theme/button";
import theme from "../theme/dialog";

type GlassUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;

type DialogProps = React.ComponentProps<typeof UIDialog>;

type UIDialogBackdropProps = React.ComponentProps<typeof UIDialogBackdrop>;
type DialogBackdropProps = Omit<
  UIDialogBackdropProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIDialogBackdropProps["style"];
};

function DialogBackdrop({
  className,
  style,
  ...props
}: DialogBackdropProps) {
  const styles = theme();

  return (
    <UIDialogBackdrop
      {...props}
      style={style}
      className={cn(styles.backdrop(), className)}
    />
  );
}

type UIDialogViewportProps = React.ComponentProps<typeof UIDialogViewport>;
type DialogViewportProps = Omit<
  UIDialogViewportProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIDialogViewportProps["style"];
};

function DialogViewport({
  className,
  style,
  ...props
}: DialogViewportProps) {
  const styles = theme();

  return (
    <UIDialogViewport
      {...props}
      style={style}
      className={cn(styles.viewport(), className)}
    />
  );
}

type UIDialogContentProps = React.ComponentProps<typeof UIDialogContent>;
type DialogContentProps = Omit<
  UIDialogContentProps,
  "children" | "className" | "style"
> & {
  children?: UIDialogContentProps["children"];
  className?: ClassValue;
  style?: UIDialogContentProps["style"];
  ui?: GlassUI;
};

function DialogContent({
  children,
  className,
  style,
  ui,
  ...props
}: DialogContentProps) {
  const styles = theme();

  return (
    <UIDialogContent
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
    </UIDialogContent>
  );
}

type UIDialogTitleProps = React.ComponentProps<typeof UIDialogTitle>;
type DialogTitleProps = Omit<UIDialogTitleProps, "className" | "style"> & {
  className?: ClassValue;
  style?: UIDialogTitleProps["style"];
};

function DialogTitle({ className, style, ...props }: DialogTitleProps) {
  const styles = theme();

  return (
    <UIDialogTitle
      {...props}
      style={style}
      className={cn(styles.title(), className)}
    />
  );
}

type UIDialogDescriptionProps = React.ComponentProps<
  typeof UIDialogDescription
>;
type DialogDescriptionProps = Omit<
  UIDialogDescriptionProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIDialogDescriptionProps["style"];
};

function DialogDescription({
  className,
  style,
  ...props
}: DialogDescriptionProps) {
  const styles = theme();

  return (
    <UIDialogDescription
      {...props}
      style={style}
      className={cn(styles.description(), className)}
    />
  );
}

function DialogButtonSurface({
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

type UIDialogTriggerProps = React.ComponentProps<typeof UIDialogTrigger>;
type DialogTriggerProps = Omit<
  UIDialogTriggerProps,
  "children" | "className" | "style"
> & {
  children?: UIDialogTriggerProps["children"];
  className?: ClassValue;
  style?: UIDialogTriggerProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function DialogTrigger({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: DialogTriggerProps) {
  const styles = buttonTheme({ size });

  if (render !== undefined) {
    return (
      <UIDialogTrigger
        {...props}
        render={render}
        style={style}
        className={className === undefined ? undefined : cn(className)}
      >
        {children}
      </UIDialogTrigger>
    );
  }

  return (
    <UIDialogTrigger
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <DialogButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </DialogButtonSurface>
      )}
    </UIDialogTrigger>
  );
}

type UIDialogCloseProps = React.ComponentProps<typeof UIDialogClose>;
type DialogCloseProps = Omit<
  UIDialogCloseProps,
  "children" | "className" | "style"
> & {
  children?: UIDialogCloseProps["children"];
  className?: ClassValue;
  style?: UIDialogCloseProps["style"];
  size?: ButtonSize;
  ui?: GlassUI;
};

function DialogClose({
  children,
  className,
  render,
  size,
  style,
  ui,
  ...props
}: DialogCloseProps) {
  const styles = buttonTheme({ size });

  if (render !== undefined) {
    return (
      <UIDialogClose
        {...props}
        render={render}
        style={style}
        className={className === undefined ? undefined : cn(className)}
      >
        {children}
      </UIDialogClose>
    );
  }

  return (
    <UIDialogClose
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <DialogButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </DialogButtonSurface>
      )}
    </UIDialogClose>
  );
}

type UIDialogShortcutProps = React.ComponentProps<typeof UIDialogShortcut>;
type DialogShortcutProps = Omit<
  UIDialogShortcutProps,
  "className" | "style"
> & {
  className?: ClassValue;
  style?: UIDialogShortcutProps["style"];
};

function DialogShortcut({
  className,
  style,
  ...props
}: DialogShortcutProps) {
  return (
    <UIDialogShortcut
      {...props}
      style={style}
      className={cn("text-xs opacity-60", className)}
    />
  );
}

function Dialog(props: DialogProps) {
  return <UIDialog {...props} />;
}

export {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  createDialogController,
};
export type {
  DialogBackdropProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogProps,
  DialogShortcutProps,
  DialogTitleProps,
  DialogTriggerProps,
  DialogViewportProps,
};
