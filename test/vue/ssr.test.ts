import { renderToString } from "@vue/server-renderer";
import { describe, expect, it } from "vitest";
import { createSSRApp, h } from "vue";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@xingxingmofashu/ui/vue/accordion";
import { Button } from "@xingxingmofashu/ui/vue/button";

describe("v2 Vue SSR", () => {
  it("renders Button decoration and state attributes on the server", async () => {
    const app = createSSRApp({
      render: () =>
        h(
          Button,
          { "aria-label": "Save" },
          { default: () => "Save" },
        ),
    });
    const html = await renderToString(app);

    expect(html).toContain('data-slot="button"');
    expect(html).toContain('data-ui-slot="glass"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("Save");
  });

  it("renders Accordion state and decoration on the server", async () => {
    const app = createSSRApp({
      render: () =>
        h(
          Accordion,
          { defaultValue: ["shipping"] },
          {
            default: () => [
              h(AccordionItem, { value: "shipping" }, {
                default: () => [
                  h(AccordionHeader, null, {
                    default: () =>
                      h(AccordionTrigger, null, {
                        default: () => "Shipping",
                      }),
                  }),
                  h(AccordionPanel, null, {
                    default: () => "Arrives in five days.",
                  }),
                ],
              }),
            ],
          },
        ),
    });
    const html = await renderToString(app);

    expect(html).toContain('data-slot="accordion"');
    expect(html).toContain('data-ui-slot="glass"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain("Arrives in five days.");
  });
});
