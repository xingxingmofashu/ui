"use client";

import {
  Radio as UIRadio,
  RadioGroup as UIRadioGroup,
  RadioIndicator as UIRadioIndicator,
} from "@ui-sdk/react/radio";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/radio";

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

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof UIRadioGroup>) {
  const styles = theme();

  return (
    <UIRadioGroup
      {...props}
      className={mergeClassName(styles.group(), className)}
    />
  );
}

function Radio({ children, className, ...props }: React.ComponentProps<typeof UIRadio>) {
  const styles = theme();

  return (
    <UIRadio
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
    </UIRadio>
  );
}

function RadioIndicator({
  className,
  ...props
}: React.ComponentProps<typeof UIRadioIndicator>) {
  const styles = theme();

  return (
    <UIRadioIndicator
      {...props}
      className={mergeClassName(styles.indicator(), className)}
    />
  );
}

export { Radio, RadioGroup, RadioIndicator };
export * from "@ui-sdk/react/radio";
