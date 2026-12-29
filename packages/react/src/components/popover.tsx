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
} from "@ui-sdk/react/popover";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/popover";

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

function PopoverTrigger({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIPopoverTrigger>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIPopoverTrigger {...props} render={render} className={className}>
        {children}
      </UIPopoverTrigger>
    );
  }

  return (
    <UIPopoverTrigger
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
    </UIPopoverTrigger>
  );
}

function PopoverContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIPopoverContent>) {
  const styles = theme();

  return (
    <UIPopoverContent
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
    </UIPopoverContent>
  );
}

function PopoverTitle({
  className,
  ...props
}: React.ComponentProps<typeof UIPopoverTitle>) {
  const styles = theme();

  return (
    <UIPopoverTitle
      {...props}
      className={mergeClassName(styles.title(), className)}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<typeof UIPopoverDescription>) {
  const styles = theme();

  return (
    <UIPopoverDescription
      {...props}
      className={mergeClassName(styles.description(), className)}
    />
  );
}

function PopoverClose({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UIPopoverClose>) {
  const styles = buttonTheme();

  if (render) {
    return (
      <UIPopoverClose {...props} render={render} className={className}>
        {children}
      </UIPopoverClose>
    );
  }

  return (
    <UIPopoverClose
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
    </UIPopoverClose>
  );
}

function PopoverArrow({
  className,
  ...props
}: React.ComponentProps<typeof UIPopoverArrow>) {
  const styles = theme();

  return (
    <UIPopoverArrow
      {...props}
      className={mergeClassName(styles.arrow(), className)}
    />
  );
}

function PopoverShortcut({
  className,
  ...props
}: React.ComponentProps<typeof UIPopoverShortcut>) {
  const styles = theme();

  return (
    <UIPopoverShortcut
      {...props}
      className={mergeClassName(styles.shortcut(), className)}
    />
  );
}

function Popover(props: React.ComponentProps<typeof UIPopover>) {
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
};
export * from "@ui-sdk/react/popover";
