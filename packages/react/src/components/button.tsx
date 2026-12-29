"use client";

import { Button as UIButton, type ButtonProps } from "@ui-sdk/react/button";
import { cn } from "cn";

import theme from "@xingxingmofashu/ui/theme/button";

function Button({ children, className, style, ...props }: ButtonProps) {
  const styles = theme();

  return (
    <UIButton
      {...props}
      style={style}
      className={(state) =>
        cn(
          styles.root(),
          typeof className === "function" ? className(state) : className,
        )
      }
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
    </UIButton>
  );
}

export { Button };
export * from "@ui-sdk/react/button";
