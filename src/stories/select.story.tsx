import * as React from "react";
import { Select } from "../components/ui/select";
import type { SelectProps, SelectOption } from "../components/ui/select";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SelectProps["inputSize"]>[] = [
  "xsmall",
  "small",
  "medium",
  "large",
];

const OPTIONS: SelectOption[] = [
  { value: "apple", label: "Apple", description: "신선한 청송 사과" },
  { value: "banana", label: "Banana", description: "달콤한 유기농 바나나" },
  { value: "cherry", label: "Cherry", description: "미국산 체리" },
  { value: "durian", label: "Durian", description: "열대 과일의 왕 (품절)", disabled: true },
  { value: "elderberry", label: "Elderberry", description: "항산화 엘더베리" },
  { value: "grape", label: "Grape", description: "샤인머스캣 포도" },
];

export const selectStory: Story = {
  name: "Select & Combobox",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-13582",
  controls: [
    {
      type: "select",
      name: "inputSize",
      label: "size",
      options: SIZES,
      default: "medium",
    },
    { type: "text", name: "placeholder", label: "placeholder", default: "과일을 선택해 주세요" },
    { type: "boolean", name: "searchable", label: "searchable (Combobox 모드)", default: true },
    { type: "boolean", name: "clearable", label: "clearable (선택 해제)", default: true },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  render: (args) => {
    return (
      <div className="w-[320px] p-4">
        <Select
          {...args}
          options={OPTIONS}
          defaultValue="banana"
        />
      </div>
    );
  },
  gallery: <SelectGallery />,
};

function SelectGallery() {
  const [val1, setVal1] = React.useState("apple");
  const [val2, setVal2] = React.useState("banana");

  return (
    <div className="flex max-w-[360px] flex-col gap-6 p-2">
      {/* 1. Combobox (검색 모드) */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Combobox Mode (실시간 검색 + 설명 2 Lines)
        </span>
        <Select
          options={OPTIONS}
          value={val1}
          onValueChange={setVal1}
          searchable
          clearable
          placeholder="과일 검색 및 선택…"
        />
      </div>

      {/* 2. 일반 Select */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Standard Select
        </span>
        <Select
          options={OPTIONS}
          value={val2}
          onValueChange={setVal2}
          clearable
        />
      </div>

      {/* 3. 4가지 P.V UI Kit 사이즈 */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Sizes (xsmall 28 / small 32 / medium 36 / large 44)
        </span>
        <Select options={OPTIONS} inputSize="xsmall" defaultValue="apple" />
        <Select options={OPTIONS} inputSize="small" defaultValue="banana" />
        <Select options={OPTIONS} inputSize="medium" defaultValue="cherry" />
        <Select options={OPTIONS} inputSize="large" defaultValue="grape" />
      </div>

      {/* 4. 상태별 */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          States (Invalid & Disabled)
        </span>
        <Select options={OPTIONS} invalid defaultValue="durian" />
        <Select options={OPTIONS} disabled defaultValue="apple" />
      </div>
    </div>
  );
}
