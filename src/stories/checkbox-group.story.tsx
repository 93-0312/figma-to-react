import * as React from "react";
import { CheckboxGroup, CheckboxGroupItem } from "../components/ui/checkbox-group";
import type { Story } from "../playground/types";

export const checkboxGroupStory: Story = {
  name: "Checkbox Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-26531",
  controls: [
    { type: "boolean", name: "disabled", label: "disabled (그룹)", default: false },
    { type: "boolean", name: "withDescription", label: "with description", default: false },
  ],
  render: (args) => (
    <div className="w-[300px]">
      <CheckboxGroup
        aria-label="checkbox group preview"
        defaultValue={["b"]}
        disabled={Boolean(args.disabled)}
      >
        {(["a", "b", "c"] as const).map((v) => (
          <CheckboxGroupItem
            key={v}
            value={v}
            title={`옵션 ${v.toUpperCase()}`}
            description={args.withDescription ? "추가 세부 설명 텍스트입니다." : undefined}
          />
        ))}
      </CheckboxGroup>
    </div>
  ),
  gallery: <CheckboxGroupGallery />,
};

/** 부모 tri-state 데모: 부모 checked/indeterminate 는 자식 선택 상태에서 파생 */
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
        title="전체 선택"
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={toggleAll}
      />
      {CHILDREN.map((c) => (
        <CheckboxGroupItem key={c} value={c} title={`하위 항목 ${c}`} depth={1} />
      ))}
    </CheckboxGroup>
  );
}

function CheckboxGroupGallery() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="mb-2 block text-xs text-muted-foreground">
          부모-자식 트리 (indeterminate 부분 선택)
        </span>
        <div className="w-[300px]">
          <NestedTreeDemo />
        </div>
      </div>
      <div>
        <span className="mb-2 block text-xs text-muted-foreground">
          설명 포함 목록
        </span>
        <div className="w-[300px]">
          <CheckboxGroup defaultValue={["email"]}>
            <CheckboxGroupItem
              value="email"
              title="이메일 수신"
              description="이벤트 및 프로모션 안내를 받습니다."
            />
            <CheckboxGroupItem
              value="sms"
              title="SMS 알림"
              description="중요 서비스 공지 및 인증번호를 수신합니다."
            />
          </CheckboxGroup>
        </div>
      </div>
    </div>
  );
}
