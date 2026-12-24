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
import { cn } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { type GlassDecorationUI } from "../shared/decoration";
import {
  resolveClassName,
  type StateClassName,
  type StateOfClassName,
} from "../shared/class-name";
import buttonTheme from "../theme/button";
import theme from "../theme/dialog";
import { GlassLayers } from "./glass";

type ButtonSize = NonNullable<VariantProps<typeof buttonTheme>["size"]>;

type DialogProps = React.ComponentProps<typeof UIDialog>;

type DialogBackdropSDKProps = React.ComponentProps<typeof UIDialogBackdrop>;
type DialogBackdropProps = Omit<
  DialogBackdropSDKProps,
  "className" | "style"
> & {
  className?: StateClassName<
    StateOfClassName<DialogBackdropSDKProps["className"]>
  >;
  style?: DialogBackdropSDKProps["style"];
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
      className={resolveClassName(styles.backdrop(), className)}
    />
  );
}

type DialogViewportSDKProps = React.ComponentProps<typeof UIDialogViewport>;
type DialogViewportProps = Omit<
  DialogViewportSDKProps,
  "className" | "style"
> & {
  className?: StateClassName<
    StateOfClassName<DialogViewportSDKProps["className"]>
  >;
  style?: DialogViewportSDKProps["style"];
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
      className={resolveClassName(styles.viewport(), className)}
    />
  );
}

type DialogContentSDKProps = React.ComponentProps<typeof UIDialogContent>;
type DialogContentProps = Omit<
  DialogContentSDKProps,
  "children" | "className" | "style"
> & {
  children?: DialogContentSDKProps["children"];
  className?: StateClassName<
    StateOfClassName<DialogContentSDKProps["className"]>
  >;
  style?: DialogContentSDKProps["style"];
  ui?: GlassDecorationUI;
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
      className={resolveClassName(
        cn(styles.popup(), styles.content()),
        className,
      )}
    >
      {(state) => (
        <>
          <GlassLayers
            glass={styles.glass()}
            overlay={styles.overlay()}
            ui={ui}
          />
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIDialogContent>
  );
}

type DialogTitleSDKProps = React.ComponentProps<typeof UIDialogTitle>;
type DialogTitleProps = Omit<DialogTitleSDKProps, "className" | "style"> & {
  className?: StateClassName<
    StateOfClassName<DialogTitleSDKProps["className"]>
  >;
  style?: DialogTitleSDKProps["style"];
};

function DialogTitle({ className, style, ...props }: DialogTitleProps) {
  const styles = theme();

  return (
    <UIDialogTitle
      {...props}
      style={style}
      className={resolveClassName(styles.title(), className)}
    />
  );
}

type DialogDescriptionSDKProps = React.ComponentProps<
  typeof UIDialogDescription
>;
type DialogDescriptionProps = Omit<
  DialogDescriptionSDKProps,
  "className" | "style"
> & {
  className?: StateClassName<
    StateOfClassName<DialogDescriptionSDKProps["className"]>
  >;
  style?: DialogDescriptionSDKProps["style"];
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
      className={resolveClassName(styles.description(), className)}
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
  ui?: GlassDecorationUI;
}) {
  return (
    <span data-ui-slot="base" className={styles.base()}>
      <GlassLayers
        glass={styles.glass()}
        overlay={styles.overlay()}
        ui={ui}
      />
      {children !== undefined && children !== null && children !== false ? (
        <span data-ui-slot="label" className={styles.label()}>
          {children}
        </span>
      ) : null}
    </span>
  );
}

type DialogTriggerSDKProps = React.ComponentProps<typeof UIDialogTrigger>;
type DialogTriggerProps = Omit<
  DialogTriggerSDKProps,
  "children" | "className" | "style"
> & {
  children?: DialogTriggerSDKProps["children"];
  className?: StateClassName<
    StateOfClassName<DialogTriggerSDKProps["className"]>
  >;
  style?: DialogTriggerSDKProps["style"];
  size?: ButtonSize;
  ui?: GlassDecorationUI;
};

function DialogTrigger({
  children,
  className,
  size,
  style,
  ui,
  ...props
}: DialogTriggerProps) {
  const styles = buttonTheme({ size });

  return (
    <UIDialogTrigger
      {...props}
      style={style}
      className={resolveClassName(styles.root(), className)}
    >
      {(state) => (
        <DialogButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </DialogButtonSurface>
      )}
    </UIDialogTrigger>
  );
}

type DialogCloseSDKProps = React.ComponentProps<typeof UIDialogClose>;
type DialogCloseProps = Omit<
  DialogCloseSDKProps,
  "children" | "className" | "style"
> & {
  children?: DialogCloseSDKProps["children"];
  className?: StateClassName<
    StateOfClassName<DialogCloseSDKProps["className"]>
  >;
  style?: DialogCloseSDKProps["style"];
  size?: ButtonSize;
  ui?: GlassDecorationUI;
};

function DialogClose({
  children,
  className,
  size,
  style,
  ui,
  ...props
}: DialogCloseProps) {
  const styles = buttonTheme({ size });

  return (
    <UIDialogClose
      {...props}
      style={style}
      className={resolveClassName(styles.root(), className)}
    >
      {(state) => (
        <DialogButtonSurface styles={styles} ui={ui}>
          {typeof children === "function" ? children(state) : children}
        </DialogButtonSurface>
      )}
    </UIDialogClose>
  );
}

type DialogShortcutSDKProps = React.ComponentProps<typeof UIDialogShortcut>;
type DialogShortcutProps = Omit<
  DialogShortcutSDKProps,
  "className" | "style"
> & {
  className?: StateClassName<
    StateOfClassName<DialogShortcutSDKProps["className"]>
  >;
  style?: DialogShortcutSDKProps["style"];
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
      className={resolveClassName("text-xs opacity-60", className)}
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
