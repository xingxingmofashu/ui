import { useState } from "react";

import { ArrowRight, Plus } from "lucide-react";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";
import { Button } from "@xingxingmofashu/ui/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@xingxingmofashu/ui/react/dialog";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <section
      data-testid="repl-welcome"
      className="flex w-full max-w-2xl flex-col gap-6 rounded-[2rem] border border-ui-glass-border bg-ui-surface p-6 text-ui-ink shadow-2xl"
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button leadingIcon={<Plus />} onClick={() => setCount((value) => value + 1)}>
          Add one
        </Button>
        <span aria-live="polite" className="text-sm text-ui-ink/70">
          Clicked {count} {count === 1 ? "time" : "times"}
        </span>
        <Dialog>
          <DialogTrigger render={<Button trailingIcon={<ArrowRight />} />}>
            Open dialog
          </DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Workspace settings</DialogTitle>
            <DialogDescription>
              Edit the code on the left and the preview updates as you type.
            </DialogDescription>
            <div className="mt-6 flex justify-end">
              <DialogClose>Done</DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Accordion defaultValue={["shipping"]}>
        <AccordionItem value="shipping">
          <AccordionHeader>
            <AccordionTrigger>How long does shipping take?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Standard shipping takes 3-5 business days.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionHeader>
            <AccordionTrigger>What is your return policy?</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Return any item within 30 days of delivery.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
