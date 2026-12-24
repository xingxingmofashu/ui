import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/react/accordion";
import { Button } from "@xingxingmofashu/ui/react/button";

describe("v2 React SSR", () => {
  it("renders Button decoration and state attributes on the server", () => {
    const html = renderToString(<Button>Save</Button>);

    expect(html).toContain('data-slot="button"');
    expect(html).toContain('data-ui-slot="glass"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("Save");
  });

  it("renders Accordion state and decoration on the server", () => {
    const html = renderToString(
      <Accordion defaultValue={["shipping"]}>
        <AccordionItem value="shipping">
          <AccordionHeader>
            <AccordionTrigger>Shipping</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Arrives in five days.</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    );

    expect(html).toContain('data-slot="accordion"');
    expect(html).toContain('data-ui-slot="glass"');
    expect(html).toContain("aria-expanded=\"true\"");
    expect(html).toContain("Arrives in five days.");
  });
});
