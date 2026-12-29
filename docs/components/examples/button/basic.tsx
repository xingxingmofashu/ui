"use client";

import { Plus, RotateCcw } from "lucide-react";
import { useState } from "react";

import { Button } from "@xingxingmofashu/ui/react/button";

export default function ButtonBasicDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => setCount((value) => value + 1)}>
          <Plus />
          Add one
        </Button>
        <Button onClick={() => setCount(0)} disabled={count === 0}>
          <RotateCcw />
          Reset
        </Button>
      </div>
      <p aria-live="polite" className="text-sm text-ui-ink/70">
        Clicked {count} {count === 1 ? "time" : "times"}
      </p>
    </div>
  );
}
