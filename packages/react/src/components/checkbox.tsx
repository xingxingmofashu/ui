"use client";

import {
  Checkbox as UICheckbox,
  CheckboxGroup as UICheckboxGroup,
  CheckboxIndicator as UICheckboxIndicator,
} from "@ui-sdk/react/checkbox";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/checkbox";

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

function Checkbox({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UICheckbox>) {
  const styles = theme();

  return (
    <UICheckbox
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
    </UICheckbox>
  );
}

function CheckboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof UICheckboxGroup>) {
  const styles = theme();

  return (
    <UICheckboxGroup
      {...props}
      className={mergeClassName(styles.group(), className)}
    />
  );
}

function CheckboxIndicator({
  className,
  ...props
}: React.ComponentProps<typeof UICheckboxIndicator>) {
  const styles = theme();

  return (
    <UICheckboxIndicator
      {...props}
      className={mergeClassName(styles.indicator(), className)}
    />
  );
}

export { Checkbox, CheckboxGroup, CheckboxIndicator };
export * from "@ui-sdk/react/checkbox";
