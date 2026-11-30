import * as React from "react";
import { Input } from "../components/ui/input";
import type { InputProps } from "../components/ui/input";
import { InputGroup, InputGroupKbd } from "../components/ui/input-group";
import { Badge } from "../components/ui/badge";
import { ActionButton } from "../components/ui/action-button";
import { SearchIcon, InfoIcon, CloseIcon, PlusIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const SIZES: NonNullable<InputProps["inputSize"]>[] = [
  "xsmall",
  "small",
  "medium",
  "large",
];

const POSITIONS: NonNullable<InputProps["position"]>[] = [
  "default",
  "left",
  "middle",
  "right",
];

const ADDITIONALS = [
  "Default",
  "EndIcon",
  "StartAndEndText",
  "Button",
  "Badge",
  "KeyboardShortcut",
  "LoadingSpinner",
  "InnerLabel",
] as const;
type Additional = (typeof ADDITIONALS)[number];

function renderInputGroupVariant(
  additional: Additional,
  opts?: { invalid?: boolean; disabled?: boolean }
) {
  const common = { invalid: opts?.invalid, disabled: opts?.disabled };
  switch (additional) {
    case "Default":
      return <InputGroup placeholder="검색어 입력" leftIcon={<SearchIcon className="size-4" />} {...common} />;
    case "EndIcon":
      return <InputGroup placeholder="클리어 가능" rightIcon={<CloseIcon className="size-4" />} {...common} />;
    case "StartAndEndText":
      return <InputGroup placeholder="당근" prefix="https://" suffix=".com" {...common} />;
    case "Button":
      return (
        <InputGroup
          placeholder="검색어 입력"
          button={
            <ActionButton variant="brandSolid" size="small">
              검색
            </ActionButton>
          }
          {...common}
        />
      );
    case "Badge":
      return (
        <InputGroup
          placeholder="태그 입력"
          badge={<Badge variant="secondary">신규</Badge>}
          {...common}
        />
      );
    case "KeyboardShortcut":
      return (
        <InputGroup placeholder="단축키 검색" kbd={<InputGroupKbd>⌘K</InputGroupKbd>} {...common} />
      );
    case "LoadingSpinner":
      return <InputGroup placeholder="조회 중..." loading {...common} />;
    case "InnerLabel":
      return (
        <InputGroup
          innerLabel="이메일 주소"
          rightIcon={<InfoIcon className="size-4" />}
          placeholder="user@example.com"
          {...common}
        />
      );
  }
}

export const inputStory: Story = {
  name: "Input & Input Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18886",
  controls: [
    { type: "text", name: "value", label: "value", default: "텍스트 입력" },
    { type: "select", name: "inputSize", label: "size", options: SIZES, default: "medium" },
    { type: "select", name: "position", label: "position", options: POSITIONS, default: "default" },
    { type: "text", name: "placeholder", label: "placeholder", default: "값을 입력해 주세요" },
    { type: "boolean", name: "clearable", label: "clearable (원클릭 삭제)", default: true },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "leftIcon", label: "left icon", default: false },
    { type: "text", name: "prefix", label: "prefix", default: "" },
    { type: "text", name: "suffix", label: "suffix", default: "" },
  ],
  render: (args, setArg) => (
    <div className="w-[320px]">
      <Input
        inputSize={args.inputSize as InputProps["inputSize"]}
        position={args.position as InputProps["position"]}
        placeholder={String(args.placeholder)}
        clearable={Boolean(args.clearable)}
        invalid={Boolean(args.invalid)}
        disabled={Boolean(args.disabled)}
        leftIcon={args.leftIcon ? <PlusIcon /> : undefined}
        prefix={args.prefix ? String(args.prefix) : undefined}
        suffix={args.suffix ? String(args.suffix) : undefined}
        value={String(args.value)}
        onChange={(e) => setArg("value", e.target.value)}
        onClear={() => setArg("value", "")}
      />
    </div>
  ),
  gallery: <InputCombinedGallery />,
};

function InputCombinedGallery() {
  const [val, setVal] = React.useState("https://google");

  return (
    <div className="flex max-w-[400px] flex-col gap-8 p-2">
      {/* 기본 Input 상태별 */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          단일 Input 상태 (Single Input States)
        </span>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">Default & Clearable</span>
          <Input placeholder="입력 후 X 버튼을 눌러보세요" defaultValue="원터치 지우기 지원" clearable />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">Invalid (Error)</span>
          <Input invalid defaultValue="잘못된 형식입니다" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">Disabled</span>
          <Input disabled defaultValue="수정할 수 없습니다" />
        </label>
      </div>

      {/* 슬롯 및 접두사/접미사 */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Prefix & Suffix
        </span>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">Prefix / Suffix</span>
          <Input
            prefix="https://"
            suffix=".com"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            clearable
            onClear={() => setVal("")}
          />
        </label>
      </div>

      {/* 4가지 규격 */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Sizes (xsmall 28 / small 32 / medium 36 / large 44)
        </span>
        <Input inputSize="xsmall" placeholder="Extra small (28px)" />
        <Input inputSize="small" placeholder="Small (32px)" />
        <Input inputSize="medium" placeholder="Medium / Regular (36px)" />
        <Input inputSize="large" placeholder="Large (44px)" />
      </div>

      {/* 연결형 Position */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          연결형 인풋 그룹 (Attached Position)
        </span>
        <div className="flex">
          <Input position="left" placeholder="Left" />
          <Input position="middle" placeholder="Middle" />
          <Input position="right" placeholder="Right" />
        </div>
      </div>

      {/* Input Group 합성 변형들 */}
      <div className="flex flex-col gap-4 border-t border-border pt-6">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          인풋 그룹 복합 애드온 (Input Group Addons)
        </span>
        {ADDITIONALS.map((a) => (
          <label key={a} className="flex flex-col gap-1.5">
            <span className="text-xs text-muted-foreground">{a}</span>
            {renderInputGroupVariant(a)}
          </label>
        ))}
      </div>
    </div>
  );
}
