import { cn, type ClassValue } from "cn";

type StateClassName<State> = ClassValue | ((state: State) => ClassValue | undefined);

type StateOfClassName<T> = T extends (state: infer State) => unknown ? State : never;

function resolveClassName<State>(
  base: ClassValue,
  className: StateClassName<State> | undefined,
) {
  if (typeof className === "function") {
    return (state: State) => cn(base, className(state));
  }

  return cn(base, className);
}

export { resolveClassName };
export type { StateClassName, StateOfClassName };
