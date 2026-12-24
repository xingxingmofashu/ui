"use client";

import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/react/accordion";
import { cn, type ClassValue } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "@xingxingmofashu/ui/shared/tv";
import theme from "@xingxingmofashu/ui/theme/accordion";

type GlassUI = {
  glass?: ClassValue;
  overlay?: ClassValue;
};

type AccordionTheme = ComponentConfig<typeof theme>;
type AccordionSize = NonNullable<VariantProps<typeof theme>["size"]>;

type UIAccordionProps = React.ComponentProps<typeof UIAccordion>;
type UIAccordionItemProps = React.ComponentProps<typeof UIAccordionItem>;
type UIAccordionHeaderProps = React.ComponentProps<typeof UIAccordionHeader>;
type UIAccordionTriggerProps = React.ComponentProps<
  typeof UIAccordionTrigger
>;
type UIAccordionPanelProps = React.ComponentProps<typeof UIAccordionPanel>;

type AccordionProps = Omit<
  UIAccordionProps,
  "children" | "className" | "style"
> & {
  /** Panels rendered by the accordion. */
  children?: UIAccordionProps["children"];
  /** Tailwind classes merged into the accordion root. */
  className?: ClassValue;
  /** Inline styles forwarded to the accordion root. */
  style?: UIAccordionProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: GlassUI;
  /** Visual size variant inherited by items and panels. */
  size?: AccordionSize;
};

function Accordion({
  children,
  className,
  size,
  style,
  ui,
  ...props
}: AccordionProps) {
  const styles = theme({ size });

  return (
    <UIAccordion
      {...props}
      style={style}
      className={cn(styles.root(), className)}
    >
      {(state) => (
        <>
          <span
            aria-hidden="true"
            data-ui-slot="glass"
            className={cn(styles.glass(), ui?.glass)}
          >
            <span
              aria-hidden="true"
              data-ui-slot="overlay"
              className={cn(styles.overlay(), ui?.overlay)}
            />
          </span>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UIAccordion>
  );
}

type AccordionItemProps = Omit<
  UIAccordionItemProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the item. */
  className?: ClassValue;
  /** Inline styles forwarded to the item. */
  style?: UIAccordionItemProps["style"];
};

function AccordionItem({
  className,
  style,
  ...props
}: AccordionItemProps) {
  const styles = theme();

  return (
    <UIAccordionItem
      {...props}
      style={style}
      className={cn(styles.item(), className)}
    />
  );
}

type AccordionHeaderProps = Omit<
  UIAccordionHeaderProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the header. */
  className?: ClassValue;
  /** Inline styles forwarded to the header. */
  style?: UIAccordionHeaderProps["style"];
};

function AccordionHeader({
  className,
  style,
  ...props
}: AccordionHeaderProps) {
  const styles = theme();

  return (
    <UIAccordionHeader
      {...props}
      style={style}
      className={cn(styles.header(), className)}
    />
  );
}

type AccordionTriggerProps = Omit<
  UIAccordionTriggerProps,
  "children" | "className" | "style"
> & {
  /** Visible content, or a function of the item state. */
  children?: UIAccordionTriggerProps["children"];
  /** Tailwind classes merged into the trigger. */
  className?: ClassValue;
  /** Inline styles forwarded to the trigger. */
  style?: UIAccordionTriggerProps["style"];
  /** Replaces the default plus icon. Set to `false` to hide the indicator. */
  indicator?: React.ReactNode | false;
  /** Tailwind classes for the indicator decoration. */
  ui?: Partial<Pick<AccordionTheme["slots"], "indicator" | "indicatorIcon">>;
};

function AccordionTrigger({
  children,
  className,
  indicator,
  style,
  ui,
  ...props
}: AccordionTriggerProps) {
  const styles = theme();

  return (
    <UIAccordionTrigger
      {...props}
      style={style}
      className={cn(styles.trigger(), className)}
    >
      {(state) => {
        const content =
          typeof children === "function" ? children(state) : children;

        return (
          <>
            {content !== undefined &&
            content !== null &&
            content !== false ? (
              <span data-ui-slot="title" className={styles.title()}>
                {content}
              </span>
            ) : null}
            {indicator === false ? null : (
              <span
                aria-hidden="true"
                data-ui-slot="indicator"
                className={cn(styles.indicator(), ui?.indicator)}
              >
                {indicator === undefined ? (
                  <span
                    aria-hidden="true"
                    data-ui-slot="indicator-icon"
                    className={cn(
                      "ui-icon-plus",
                      styles.indicatorIcon(),
                      ui?.indicatorIcon,
                    )}
                  />
                ) : (
                  indicator
                )}
              </span>
            )}
          </>
        );
      }}
    </UIAccordionTrigger>
  );
}

type AccordionPanelProps = Omit<
  UIAccordionPanelProps,
  "children" | "className" | "style"
> & {
  /** Panel content, or a function of the item state. */
  children?: UIAccordionPanelProps["children"];
  /** Tailwind classes merged into the panel. */
  className?: ClassValue;
  /** Inline styles forwarded to the panel. */
  style?: UIAccordionPanelProps["style"];
};

function AccordionPanel({
  children,
  className,
  style,
  ...props
}: AccordionPanelProps) {
  const styles = theme();

  return (
    <UIAccordionPanel
      {...props}
      style={style}
      className={cn(styles.panel(), className)}
    >
      {(state) => (
        <div data-ui-slot="panel-content" className={styles.panelContent()}>
          {typeof children === "function" ? children(state) : children}
        </div>
      )}
    </UIAccordionPanel>
  );
}

export {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  createAccordionController,
};
export type {
  AccordionHeaderProps,
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps,
};
export type {
  AccordionApi,
  AccordionChangeOptions,
  AccordionController,
  AccordionHeaderState,
  AccordionItemState,
  AccordionOptions,
  AccordionPanelState,
  AccordionPrimitive,
  AccordionState,
  AccordionTriggerState,
  AccordionValueChangeReason,
} from "@ui-sdk/core/accordion";
