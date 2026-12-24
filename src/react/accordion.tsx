"use client";

import {
  Accordion as UIAccordion,
  AccordionHeader as UIAccordionHeader,
  AccordionItem as UIAccordionItem,
  AccordionPanel as UIAccordionPanel,
  AccordionTrigger as UIAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/react/accordion";
import { cn } from "cn";
import * as React from "react";
import { type VariantProps } from "tailwind-variants";

import { type ComponentConfig } from "../internal/tv";
import {
  resolveClassName,
  type StateClassName,
  type StateOfClassName,
} from "../shared/class-name";
import { plusIcon } from "../shared/icons";
import theme from "../theme/accordion";

type AccordionTheme = ComponentConfig<typeof theme>;
type AccordionSize = NonNullable<VariantProps<typeof theme>["size"]>;

type SDKAccordionProps = React.ComponentProps<typeof UIAccordion>;
type SDKAccordionItemProps = React.ComponentProps<typeof UIAccordionItem>;
type SDKAccordionHeaderProps = React.ComponentProps<typeof UIAccordionHeader>;
type SDKAccordionTriggerProps = React.ComponentProps<
  typeof UIAccordionTrigger
>;
type SDKAccordionPanelProps = React.ComponentProps<typeof UIAccordionPanel>;

type AccordionProps = Omit<
  SDKAccordionProps,
  "children" | "className" | "style"
> & {
  /** Panels rendered by the accordion. */
  children?: SDKAccordionProps["children"];
  /** Tailwind classes merged into the accordion root. */
  className?: StateClassName<
    StateOfClassName<SDKAccordionProps["className"]>
  >;
  /** Inline styles forwarded to the accordion root. */
  style?: SDKAccordionProps["style"];
  /** Tailwind classes for internal decoration slots. */
  ui?: Pick<AccordionTheme["slots"], "glass" | "overlay">;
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
      className={resolveClassName(styles.root(), className)}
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
  SDKAccordionItemProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the item. */
  className?: StateClassName<
    StateOfClassName<SDKAccordionItemProps["className"]>
  >;
  /** Inline styles forwarded to the item. */
  style?: SDKAccordionItemProps["style"];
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
      className={resolveClassName(styles.item(), className)}
    />
  );
}

type AccordionHeaderProps = Omit<
  SDKAccordionHeaderProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the header. */
  className?: StateClassName<
    StateOfClassName<SDKAccordionHeaderProps["className"]>
  >;
  /** Inline styles forwarded to the header. */
  style?: SDKAccordionHeaderProps["style"];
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
      className={resolveClassName(styles.header(), className)}
    />
  );
}

type AccordionTriggerProps = Omit<
  SDKAccordionTriggerProps,
  "children" | "className" | "style"
> & {
  /** Visible content, or a function of the item state. */
  children?: SDKAccordionTriggerProps["children"];
  /** Tailwind classes merged into the trigger. */
  className?: StateClassName<
    StateOfClassName<SDKAccordionTriggerProps["className"]>
  >;
  /** Inline styles forwarded to the trigger. */
  style?: SDKAccordionTriggerProps["style"];
  /** Replaces the default plus icon. Set to `false` to hide the indicator. */
  indicator?: React.ReactNode | false;
  /** Tailwind classes for the indicator decoration. */
  ui?: Partial<Pick<AccordionTheme["slots"], "indicator" | "indicatorIcon">>;
};

function PlusGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={plusIcon.viewBox}
      fill={plusIcon.fill}
      stroke={plusIcon.stroke}
      strokeWidth={plusIcon.strokeWidth}
      strokeLinecap={plusIcon.strokeLinecap}
      strokeLinejoin={plusIcon.strokeLinejoin}
      className={className}
    >
      <path d={plusIcon.path} />
    </svg>
  );
}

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
      className={resolveClassName(styles.trigger(), className)}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          {indicator === false ? null : (
            <span
              aria-hidden="true"
              data-ui-slot="indicator"
              className={cn(styles.indicator(), ui?.indicator)}
            >
              {indicator === undefined ? (
                <PlusGlyph
                  className={cn(styles.indicatorIcon(), ui?.indicatorIcon)}
                />
              ) : (
                indicator
              )}
            </span>
          )}
        </>
      )}
    </UIAccordionTrigger>
  );
}

type AccordionPanelProps = Omit<
  SDKAccordionPanelProps,
  "className" | "style"
> & {
  /** Tailwind classes merged into the panel. */
  className?: StateClassName<
    StateOfClassName<SDKAccordionPanelProps["className"]>
  >;
  /** Inline styles forwarded to the panel. */
  style?: SDKAccordionPanelProps["style"];
};

function AccordionPanel({
  className,
  style,
  ...props
}: AccordionPanelProps) {
  const styles = theme();

  return (
    <UIAccordionPanel
      {...props}
      style={style}
      className={resolveClassName(styles.panel(), className)}
    />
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
