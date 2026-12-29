"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";

const items = [
  {
    value: "shipping",
    title: "How long does shipping take?",
    content: "Standard shipping takes 3-5 business days.",
  },
  {
    value: "returns",
    title: "What is your return policy?",
    content: "Return any item within 30 days of delivery.",
  },
];

export default function AccordionBasicDemo() {
  return (
    <Accordion className="w-full max-w-md" defaultValue={["shipping"]}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionHeader>
            <AccordionTrigger>
              {item.title}
              <ChevronDownIcon aria-hidden="true" />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{item.content}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
