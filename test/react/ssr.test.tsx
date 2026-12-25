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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import { Input } from "@xingxingmofashu/ui/react/input";
import { Textarea } from "@xingxingmofashu/ui/react/textarea";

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

  it("renders Input with its glass class on the server", () => {
    const html = renderToString(
      <Input aria-label="Email" defaultValue="hello@example.com" />,
    );

    expect(html).toContain('data-slot="input"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("hello@example.com");
  });

  it("renders Field and Textarea on the server", () => {
    const html = renderToString(
      <Field name="bio" invalid>
        <FieldLabel>Bio</FieldLabel>
        <Textarea defaultValue="Hello" />
        <FieldDescription>Tell us about yourself.</FieldDescription>
        <FieldError>Write a longer bio.</FieldError>
      </Field>,
    );

    expect(html).toContain('data-slot="field"');
    expect(html).toContain('data-slot="field-label"');
    expect(html).toContain('data-slot="textarea"');
    expect(html).toContain('data-slot="field-error"');
    expect(html).toContain("ui-glass");
    expect(html).toContain("Hello");
    expect(html).toContain("Write a longer bio.");
  });
});
