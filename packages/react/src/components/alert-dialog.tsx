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
} from "@ui-sdk/react/alert-dialog";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/alert-dialog";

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

function AlertDialogBackdrop({
  className,
  ...props
}: React.ComponentProps<typeof UIAlertDialogBackdrop>) {
  const styles = theme();

  return (
    <UIAlertDialogBackdrop
      {...props}
      className={mergeClassName(styles.backdrop(), className)}
    />
  );
}

function AlertDialogContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIAlertDialogContent>) {
  const styles = theme();

  return (
    <UIAlertDialogContent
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
    </UIAlertDialogContent>
  );
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof UIAlertDialogTitle>) {
  const styles = theme();

  return (
    <UIAlertDialogTitle
      {...props}
      className={mergeClassName(styles.title(), className)}
    />
  );
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof UIAlertDialogDescription>) {
  const styles = theme();

  return (
    <UIAlertDialogDescription
      {...props}
      className={mergeClassName(styles.description(), className)}
    />
  );
}

function AlertDialogShortcut({
  className,
  ...props
}: React.ComponentProps<typeof UIAlertDialogShortcut>) {
  const styles = theme();

  return (
    <UIAlertDialogShortcut
      {...props}
      className={mergeClassName(styles.shortcut(), className)}
    />
  );
}

function AlertDialogTrigger({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIAlertDialogTrigger>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIAlertDialogTrigger {...props} render={render} className={className}>
        {children}
      </UIAlertDialogTrigger>
    );
  }

  return (
    <UIAlertDialogTrigger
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
    </UIAlertDialogTrigger>
  );
}

function AlertDialogClose({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIAlertDialogClose>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIAlertDialogClose {...props} render={render} className={className}>
        {children}
      </UIAlertDialogClose>
    );
  }

  return (
    <UIAlertDialogClose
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
    </UIAlertDialogClose>
  );
}

function AlertDialog(props: React.ComponentProps<typeof UIAlertDialog>) {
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
};
export * from "@ui-sdk/react/alert-dialog";
