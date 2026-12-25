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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@xingxingmofashu/ui/vue/field";
import { Input } from "@xingxingmofashu/ui/vue/input";
import { Textarea } from "@xingxingmofashu/ui/vue/textarea";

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

  it("renders Input with its glass class on the server", async () => {
    const app = createSSRApp({
      render: () =>
        h(Input, {
          "aria-label": "Email",
          defaultValue: "hello@example.com",
        }),
    });
    const html = await renderToString(app);

    expect(html).toContain('data-slot="input"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("hello@example.com");
  });

  it("renders Field and Textarea on the server", async () => {
    const app = createSSRApp({
      render: () =>
        h(
          Field,
          { name: "bio", invalid: true },
          {
            default: () => [
              h(FieldLabel, null, { default: () => "Bio" }),
              h(Textarea, { defaultValue: "Hello" }),
              h(FieldDescription, null, {
                default: () => "Tell us about yourself.",
              }),
              h(FieldError, null, { default: () => "Write a longer bio." }),
            ],
          },
        ),
    });
    const html = await renderToString(app);

    expect(html).toContain('data-slot="field"');
    expect(html).toContain('data-slot="field-label"');
    expect(html).toContain('data-slot="textarea"');
    expect(html).toContain('data-slot="field-error"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("Hello");
    expect(html).toContain("Write a longer bio.");
  });
});
