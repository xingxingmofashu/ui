"use client";

import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
} from "@ui-sdk/react/accordion";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/accordion";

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

function Accordion({
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIAccordion>) {
  const styles = theme();

  return (
    <UIAccordion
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
    </UIAccordion>
  );
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof UIAccordionItem>) {
  const styles = theme();

  return (
    <UIAccordionItem
      {...props}
      className={mergeClassName(styles.item(), className)}
    />
  );
}

function AccordionHeader({
  className,
  ...props
}: React.ComponentProps<typeof UIAccordionHeader>) {
  const styles = theme();

  return (
    <UIAccordionHeader
      {...props}
      className={mergeClassName(styles.header(), className)}
    />
  );
}

function AccordionTrigger({
  className,
  ...props
}: React.ComponentProps<typeof UIAccordionTrigger>) {
  const styles = theme();

  return (
    <UIAccordionTrigger
      {...props}
      className={mergeClassName(styles.trigger(), className)}
    />
  );
}

function AccordionPanel({
  className,
  ...props
}: React.ComponentProps<typeof UIAccordionPanel>) {
  const styles = theme();

  return (
    <UIAccordionPanel
      {...props}
      className={mergeClassName(styles.panel(), className)}
    />
  );
}

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
};
export * from "@ui-sdk/react/accordion";
