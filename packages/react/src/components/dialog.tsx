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
} from "@ui-sdk/react/dialog";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/dialog";

function mergeClassName<State>(
  themeClass: string,
  className: ClassValue | ((state: State) => string | undefined) | undefined,
) {
  return (state: State) =>
    cn(
      themeClass,
      typeof className === "function"
        ? (className as (state: State) => string | undefined)(state)
        : className,
    );
}

function DialogBackdrop({
  className,
  ...props
}: React.ComponentProps<typeof UIDialogBackdrop>) {
  const styles = theme();

  return (
    <UIDialogBackdrop
      {...props}
      className={mergeClassName(styles.backdrop(), className)}
    />
  );
}

function DialogViewport({
  className,
  ...props
}: React.ComponentProps<typeof UIDialogViewport>) {
  const styles = theme();

  return (
    <UIDialogViewport
      {...props}
      className={mergeClassName(styles.viewport(), className)}
    />
  );
}

function DialogContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIDialogContent>) {
  const styles = theme();

  return (
    <UIDialogContent
      {...props}
      className={mergeClassName(styles.popup(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={styles.glass()}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={styles.overlay()}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIDialogContent>
  );
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof UIDialogTitle>) {
  const styles = theme();

  return (
    <UIDialogTitle
      {...props}
      className={mergeClassName(styles.title(), className)}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof UIDialogDescription>) {
  const styles = theme();

  return (
    <UIDialogDescription
      {...props}
      className={mergeClassName(styles.description(), className)}
    />
  );
}

function DialogTrigger({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIDialogTrigger>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIDialogTrigger {...props} render={render} className={className}>
        {children}
      </UIDialogTrigger>
    );
  }

  return (
    <UIDialogTrigger
      {...props}
      className={mergeClassName(styles.root(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={styles.glass()}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={styles.overlay()}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIDialogTrigger>
  );
}

function DialogClose({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIDialogClose>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIDialogClose {...props} render={render} className={className}>
        {children}
      </UIDialogClose>
    );
  }

  return (
    <UIDialogClose
      {...props}
      className={mergeClassName(styles.root(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={styles.glass()}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={styles.overlay()}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIDialogClose>
  );
}

function DialogShortcut({
  className,
  ...props
}: React.ComponentProps<typeof UIDialogShortcut>) {
  const styles = theme();

  return (
    <UIDialogShortcut
      {...props}
      className={mergeClassName(styles.shortcut(), className)}
    />
  );
}

function Dialog(props: React.ComponentProps<typeof UIDialog>) {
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
};
export * from "@ui-sdk/react/dialog";
