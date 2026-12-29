"use client";

import { Textarea as UITextarea } from "@ui-sdk/react/textarea";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/textarea";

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

function Textarea({
  className,
  ...props
}: React.ComponentProps<typeof UITextarea>) {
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
      <UITextarea
        {...props}
        className={mergeClassName(styles.textarea(), className)}
      />
    </span>
  );
}

export { Textarea };
export * from "@ui-sdk/react/textarea";
