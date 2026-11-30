import * as React from "react";
import { Checkbox } from "../components/ui/checkbox";
import { CheckboxGroup, CheckboxGroupItem } from "../components/ui/checkbox-group";
import type { Story } from "../playground/types";

export const checkboxStory: Story = {
  name: "Checkbox & Checkbox Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-26531",
  controls: [
    { type: "boolean", name: "checked", label: "checked (selected)", default: true },
    { type: "boolean", name: "indeterminate", label: "indeterminate (부모)", default: false },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "mobile", label: "mobile (18px)", default: false },
    { type: "text", name: "label", label: "label", default: "동의합니다" },
    { type: "text", name: "description", label: "description", default: "서비스 이용약관 및 개인정보 처리방침" },
  ],
  render: (args, setArg) => (
    <div className="p-4">
      <Checkbox
        checked={Boolean(args.checked)}
        indeterminate={Boolean(args.indeterminate)}
        invalid={Boolean(args.invalid)}
        disabled={Boolean(args.disabled)}
        mobile={Boolean(args.mobile)}
        label={String(args.label)}
        description={String(args.description)}
        onCheckedChange={(v) => setArg("checked", v)}
      />
    </div>
  ),
  gallery: <CheckboxGallery />,
};

function NestedTreeDemo() {
  const CHILDREN = ["one", "two", "three"];
  const [value, setValue] = React.useState<string[]>(["one", "two"]);
  const selected = CHILDREN.filter((c) => value.includes(c));
  const allChecked = selected.length === CHILDREN.length;
  const someChecked = selected.length > 0 && !allChecked;

  const toggleAll = (next: boolean) => {
    setValue(next ? [...CHILDREN] : []);
  };

  return (
    <CheckboxGroup value={value} onValueChange={setValue}>
      <CheckboxGroupItem
        value="parent"
        title="전체 동의"
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={toggleAll}
      />
      {CHILDREN.map((c) => (
        <CheckboxGroupItem key={c} value={c} title={`하위 동의 항목 ${c}`} depth={1} />
      ))}
    </CheckboxGroup>
  );
}

function CheckboxGallery() {
  const [checked1, setChecked1] = React.useState(true);
  const [checked2, setChecked2] = React.useState(false);
  const [checked3, setChecked3] = React.useState(true);

  return (
    <div className="flex max-w-[420px] flex-col gap-8 p-2">
      {/* 단일 체크박스 상태별 데모 */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          단일 체크박스 상태 (Single Checkbox States)
        </span>
        <Checkbox
          checked={checked1}
          onCheckedChange={setChecked1}
          label="선택된 상태 (Checked)"
          description="클릭하여 해제해 보세요"
        />
        <Checkbox
          checked={checked2}
          onCheckedChange={setChecked2}
          label="선택 해제 상태 (Unchecked)"
          description="클릭하여 선택해 보세요"
        />
        <Checkbox
          checked={checked3}
          indeterminate
          onCheckedChange={setChecked3}
          label="부분 선택 상태 (Indeterminate)"
          description="하위 항목 중 일부만 선택됨"
        />
        <Checkbox
          disabled
          checked
          label="비활성화 (Disabled Checked)"
        />
        <Checkbox
          disabled
          checked={false}
          label="비활성화 (Disabled Unchecked)"
        />
        <Checkbox
          invalid
          checked={false}
          label="에러 상태 (Invalid)"
          description="필수 동의 항목입니다"
        />
      </div>

      {/* 모바일 18px vs 데스크톱 16px */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Sizes (Desktop 16px vs Mobile 18px)
        </span>
        <div className="flex items-center gap-6">
          <Checkbox defaultChecked label="Desktop (16px)" />
          <Checkbox defaultChecked mobile label="Mobile (18px)" />
        </div>
      </div>

      {/* 체크박스 그룹 데모 */}
      <div className="flex flex-col gap-3 border-t border-border pt-6">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          체크박스 그룹 (Checkbox Group & Nested Tree)
        </span>
        <div className="rounded-[10px] border border-border p-4 bg-card shadow-xs">
          <NestedTreeDemo />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          설명 포함 체크박스 그룹
        </span>
        <div className="rounded-[10px] border border-border p-4 bg-card shadow-xs">
          <CheckboxGroup defaultValue={["email"]}>
            <CheckboxGroupItem
              value="email"
              title="이메일 수신 동의"
              description="이벤트 및 주요 프로모션 소식을 이메일로 받아봅니다."
            />
            <CheckboxGroupItem
              value="sms"
              title="SMS 알림 수신 동의"
              description="긴급 공지 및 보안 인증 번호를 메시지로 수신합니다."
            />
          </CheckboxGroup>
        </div>
      </div>
    </div>
  );
}
