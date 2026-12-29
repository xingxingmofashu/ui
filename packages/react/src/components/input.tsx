"use client";

import {
  Input as UIInput,
  InputClear as UIInputClear,
  InputGroup as UIInputGroup,
} from "@ui-sdk/react/input";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/input";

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

function Input({ className, ...props }: React.ComponentProps<typeof UIInput>) {
  const styles = theme();

  return (
    <span className={styles.root()}>
      <span aria-hidden="true" data-ui-slot="glass" className={styles.glass()}>
        <span
          aria-hidden="true"
          data-ui-slot="overlay"
          className={styles.overlay()}
        />
      </span>
      <UIInput
        {...props}
        className={mergeClassName(styles.input(), className)}
      />
    </span>
  );
}

function InputGroup({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIInputGroup>) {
  const styles = theme();

  return (
    <UIInputGroup
      {...props}
      className={mergeClassName(styles.group(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={styles.groupGlass()}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={styles.groupOverlay()}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIInputGroup>
  );
}

function InputClear({
  className,
  ...props
}: React.ComponentProps<typeof UIInputClear>) {
  const styles = theme();

  return (
    <UIInputClear
      {...props}
      className={mergeClassName(styles.clear(), className)}
    />
  );
}

export { Input, InputClear, InputGroup };
export * from "@ui-sdk/react/input";
