"use client";

import {
  Tooltip as UITooltip,
  TooltipArrow as UITooltipArrow,
  TooltipContent as UITooltipContent,
  TooltipShortcut as UITooltipShortcut,
  TooltipTrigger as UITooltipTrigger,
} from "@ui-sdk/react/tooltip";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import buttonTheme from "@xingxingmofashu/ui/theme/button";
import theme from "@xingxingmofashu/ui/theme/tooltip";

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

function TooltipTrigger({
  children,
  className,
  render,
  ...props
}: React.ComponentProps<typeof UITooltipTrigger>) {
  const styles = buttonTheme();

  if (render) {
    return <UITooltipTrigger {...props} render={render} className={className} />;
  }

  return (
    <UITooltipTrigger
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
    </UITooltipTrigger>
  );
}

function TooltipContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UITooltipContent>) {
  const styles = theme();

  return (
    <UITooltipContent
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
    </UITooltipContent>
  );
}

function TooltipArrow({
  className,
  ...props
}: React.ComponentProps<typeof UITooltipArrow>) {
  const styles = theme();

  return (
    <UITooltipArrow
      {...props}
      className={mergeClassName(styles.arrow(), className)}
    />
  );
}

function TooltipShortcut({
  className,
  ...props
}: React.ComponentProps<typeof UITooltipShortcut>) {
  const styles = theme();

  return (
    <UITooltipShortcut
      {...props}
      className={mergeClassName(styles.shortcut(), className)}
    />
  );
}

function Tooltip(props: React.ComponentProps<typeof UITooltip>) {
  return <UITooltip {...props} />;
}

export { Tooltip, TooltipArrow, TooltipContent, TooltipShortcut, TooltipTrigger };
export * from "@ui-sdk/react/tooltip";
