import { Field } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import type { Story } from "../playground/types";

export const fieldStory: Story = {
  name: "Field",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-20683",
  controls: [
    { type: "text", name: "label", label: "label", default: "Label" },
    { type: "boolean", name: "required", label: "required (*)", default: true },
    { type: "text", name: "placeholder", label: "placeholder", default: "Label" },
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["vertical", "horizontal"],
      default: "vertical",
    },
    {
      type: "select",
      name: "helper",
      label: "helper type",
      options: ["none", "description", "error", "validity"],
      default: "none",
    },
    { type: "text", name: "helperText", label: "helper text", default: "Description" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  render: (args) => {
    const helper = String(args.helper);
    const helperText = String(args.helperText);
    const isHorizontal = args.orientation === "horizontal";

    return (
      <div className={isHorizontal ? "w-[360px]" : "w-[280px]"}>
        <Field
          label={String(args.label)}
          required={Boolean(args.required)}
          orientation={args.orientation as "vertical" | "horizontal"}
          htmlFor="field-preview"
          description={helper === "description" ? helperText : undefined}
          error={helper === "error" ? helperText : undefined}
          validity={helper === "validity" ? helperText : undefined}
        >
          {isHorizontal ? (
            <Switch id="field-preview" disabled={Boolean(args.disabled)} />
          ) : (
            <Input
              id="field-preview"
              placeholder={String(args.placeholder)}
              disabled={Boolean(args.disabled)}
              invalid={helper === "error"}
            />
          )}
        </Field>
      </div>
    );
  },
  gallery: <FieldGallery />,
};

function FieldGallery() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <Field label="Default" required htmlFor="g-default">
        <Input id="g-default" placeholder="값을 입력하세요" />
      </Field>

      <Field
        label="Error State"
        required
        htmlFor="g-error"
        error="이메일 형식이 올바르지 않습니다"
      >
        <Input id="g-error" placeholder="이메일" defaultValue="invalid-email@" invalid />
      </Field>

      <Field
        label="Description"
        required
        htmlFor="g-desc"
        description="인증 코드를 수신할 휴대폰 번호를 입력하세요"
      >
        <Input id="g-desc" placeholder="010-0000-0000" />
      </Field>

      <Field
        label="Horizontal Switch"
        orientation="horizontal"
        htmlFor="g-horizontal"
        description="앱 알림 수신 동의"
      >
        <Switch id="g-horizontal" defaultChecked />
      </Field>
    </div>
  );
}
