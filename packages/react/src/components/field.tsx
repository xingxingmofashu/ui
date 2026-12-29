"use client";

import {
  Field as UIField,
  FieldControl as UIFieldControl,
  FieldDescription as UIFieldDescription,
  FieldError as UIFieldError,
  FieldGroup as UIFieldGroup,
  FieldLabel as UIFieldLabel,
  FieldLegend as UIFieldLegend,
  FieldSet as UIFieldSet,
} from "@ui-sdk/react/field";
import { cn, type ClassValue } from "cn";
import * as React from "react";

import theme from "@xingxingmofashu/ui/theme/field";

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

function Field({ className, ...props }: React.ComponentProps<typeof UIField>) {
  const styles = theme();

  return (
    <UIField {...props} className={mergeClassName(styles.root(), className)} />
  );
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldLabel>) {
  const styles = theme();

  return (
    <UIFieldLabel
      {...props}
      className={mergeClassName(styles.label(), className)}
    />
  );
}

function FieldDescription({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldDescription>) {
  const styles = theme();

  return (
    <UIFieldDescription
      {...props}
      className={mergeClassName(styles.description(), className)}
    />
  );
}

function FieldError({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldError>) {
  const styles = theme();

  return (
    <UIFieldError
      {...props}
      className={mergeClassName(styles.error(), className)}
    />
  );
}

function FieldControl({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldControl>) {
  const styles = theme();

  return (
    <UIFieldControl
      {...props}
      className={mergeClassName(styles.control(), className)}
    />
  );
}

function FieldSet({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldSet>) {
  const styles = theme();

  return (
    <UIFieldSet
      {...props}
      className={mergeClassName(styles.set(), className)}
    />
  );
}

function FieldLegend({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldLegend>) {
  const styles = theme();

  return (
    <UIFieldLegend
      {...props}
      className={mergeClassName(styles.legend(), className)}
    />
  );
}

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof UIFieldGroup>) {
  const styles = theme();

  return (
    <UIFieldGroup
      {...props}
      className={mergeClassName(styles.group(), className)}
    />
  );
}

export {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
};
export * from "@ui-sdk/react/field";
