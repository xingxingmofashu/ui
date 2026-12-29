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
  Checkbox,
  CheckboxIndicator,
} from "@xingxingmofashu/ui/react/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@xingxingmofashu/ui/react/field";
import { Input } from "@xingxingmofashu/ui/react/input";
import { Radio, RadioGroup, RadioIndicator } from "@xingxingmofashu/ui/react/radio";
import { Switch, SwitchThumb } from "@xingxingmofashu/ui/react/switch";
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
    expect(html).toContain("ui-glass-highlight");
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
    expect(html).toContain("ui-glass-highlight");
    expect(html).toContain("Hello");
    expect(html).toContain("Write a longer bio.");
  });

  it("renders Checkbox, Switch, and Radio on the server", () => {
    const html = renderToString(
      <Field>
        <FieldLabel>Choices</FieldLabel>
        <Checkbox defaultChecked aria-label="Accept">
          <CheckboxIndicator />
        </Checkbox>
        <Checkbox aria-label="Mixed" defaultChecked="indeterminate">
          <CheckboxIndicator />
        </Checkbox>
        <Switch defaultChecked aria-label="Weekly">
          <SwitchThumb />
        </Switch>
        <RadioGroup defaultValue="a" aria-label="Plan">
          <Radio value="a" aria-label="Plan A">
            <RadioIndicator />
          </Radio>
        </RadioGroup>
      </Field>,
    );

    expect(html).toContain('data-slot="checkbox"');
    expect(html).toContain('data-slot="checkbox-indicator"');
    expect(html).toContain('data-slot="switch"');
    expect(html).toContain('data-slot="switch-thumb"');
    expect(html).toContain('data-slot="radio-group"');
    expect(html).toContain('data-slot="radio"');
    expect(html).toContain('data-slot="radio-indicator"');
  });
});
