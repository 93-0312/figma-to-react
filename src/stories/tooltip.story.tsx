import { Tooltip } from "../components/ui/tooltip";
import type { TooltipProps } from "../components/ui/tooltip";
import { ActionButton } from "../components/ui/action-button";
import type { Story } from "../playground/types";

const SIDES: NonNullable<TooltipProps["side"]>[] = ["top", "right", "bottom", "left"];

export const tooltipStory: Story = {
  name: "Tooltip",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-11601",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "top" },
    { type: "text", name: "content", label: "content", default: "새 프로젝트 생성" },
    { type: "text", name: "shortcut", label: "shortcut", default: "⌘N" },
    { type: "text", name: "description", label: "description", default: "작업 공간에 새 프로젝트를 만듭니다." },
    { type: "boolean", name: "arrow", label: "arrow", default: true },
  ],
  render: (args) => (
    <div className="flex h-32 items-center justify-center">
      <Tooltip
        content={String(args.content)}
        shortcut={args.shortcut ? String(args.shortcut) : undefined}
        description={args.description ? String(args.description) : undefined}
        side={args.side as TooltipProps["side"]}
        arrow={Boolean(args.arrow)}
      >
        <ActionButton variant="neutralWeak">마우스를 올려보세요</ActionButton>
      </Tooltip>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-8 p-4">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          4가지 방향 (Top / Bottom / Left / Right)
        </span>
        <div className="flex flex-wrap gap-8 items-center py-4">
          {SIDES.map((s) => (
            <Tooltip key={s} content={`${s} 방향 툴팁`} side={s}>
              <ActionButton variant="neutralOutline">{s}</ActionButton>
            </Tooltip>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          P.V UI Kit 공식 3종 타입 (Default / Shortcut / Formatted)
        </span>
        <div className="flex flex-wrap gap-8 items-center py-4">
          <Tooltip content="기본 힌트 텍스트" side="top">
            <ActionButton variant="neutralWeak">Default</ActionButton>
          </Tooltip>

          <Tooltip content="파일 검색" shortcut="⌘K" side="top">
            <ActionButton variant="neutralWeak">Shortcut (단축키)</ActionButton>
          </Tooltip>

          <Tooltip
            content="자동 저장 활성화됨"
            description="마지막 변경사항이 1분 전에 저장되었습니다."
            side="top"
          >
            <ActionButton variant="neutralWeak">Formatted (2줄 설명)</ActionButton>
          </Tooltip>
        </div>
      </div>
    </div>
  ),
};
