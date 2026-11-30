import { Separator } from "../components/ui/separator";
import type { SeparatorProps } from "../components/ui/separator";
import type { Story } from "../playground/types";

export const separatorStory: Story = {
  name: "Separator",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14894",
  controls: [
    { type: "select", name: "orientation", label: "orientation", options: ["horizontal", "vertical"], default: "horizontal" },
    { type: "select", name: "spacing", label: "spacing", options: ["none", "regular", "spacious"], default: "regular" },
  ],
  render: (args) =>
    args.orientation === "vertical" ? (
      <div className="flex h-10 items-center gap-2 text-sm text-foreground">
        <span>파일</span>
        <Separator orientation="vertical" spacing={args.spacing as SeparatorProps["spacing"]} />
        <span>편집</span>
        <Separator orientation="vertical" spacing={args.spacing as SeparatorProps["spacing"]} />
        <span>보기</span>
      </div>
    ) : (
      <div className="w-[280px] text-sm text-foreground">
        <p className="font-semibold">상단 섹션</p>
        <p className="text-xs text-muted-foreground">섹션 요약 설명</p>
        <Separator spacing={args.spacing as SeparatorProps["spacing"]} />
        <p className="font-semibold">하단 섹션</p>
        <p className="text-xs text-muted-foreground">다음 상세 정보</p>
      </div>
    ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="w-[280px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Horizontal & Spacing (None / Regular / Spacious)
        </span>
        <div className="mt-2 text-xs text-muted-foreground">
          <span>항목 1</span>
          <Separator spacing="regular" />
          <span>항목 2 (Regular 8px)</span>
          <Separator spacing="spacious" />
          <span>항목 3 (Spacious 16px)</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Vertical (수직 구분선)
        </span>
        <div className="flex h-6 items-center text-xs text-foreground">
          <span>홈</span>
          <Separator orientation="vertical" spacing="regular" />
          <span>대시보드</span>
          <Separator orientation="vertical" spacing="regular" />
          <span>설정</span>
        </div>
      </div>
    </div>
  ),
};
