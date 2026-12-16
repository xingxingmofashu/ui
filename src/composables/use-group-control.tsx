"use client";

import * as React from "react";

/**
 * Lets a group control (such as `RadioGroup`) tell its surrounding `Field`
 * that the field label must not point `htmlFor` at one control inside the
 * group. The group is named through the field label's `aria-labelledby`
 * instead.
 */
type GroupControlRegister = () => () => void;

const GroupControlRegisterContext =
  React.createContext<GroupControlRegister | null>(null);
const GroupControlStateContext = React.createContext(false);

type GroupControlProviderProps = {
  children: React.ReactNode;
};

/** Shares whether a descendant group control is registered. */
function GroupControlProvider({ children }: GroupControlProviderProps) {
  const [count, setCount] = React.useState(0);
  const register = React.useCallback<GroupControlRegister>(() => {
    setCount((value) => value + 1);

    return () => {
      setCount((value) => Math.max(0, value - 1));
    };
  }, []);

  return (
    <GroupControlRegisterContext.Provider value={register}>
      <GroupControlStateContext.Provider value={count > 0}>
        {children}
      </GroupControlStateContext.Provider>
    </GroupControlRegisterContext.Provider>
  );
}

/** Returns whether a group control is rendered inside the current field. */
function useGroupControlFlag() {
  return React.useContext(GroupControlStateContext);
}

/** Registers the calling component as a group control for its `Field`. */
function useGroupControl() {
  const register = React.useContext(GroupControlRegisterContext);

  React.useEffect(() => {
    if (!register) {
      return;
    }

    return register();
  }, [register]);
}

export { GroupControlProvider, useGroupControl, useGroupControlFlag };
export type { GroupControlProviderProps };
