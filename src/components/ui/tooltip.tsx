import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Tooltip — P.V UI Kit Tooltip (Node 1953:11601, Page 1953:9040).
 *
 * P.V UI Kit 공식 스펙:
 * - 4개 방향: Top / Bottom / Left / Right
 * - 3개 타입: Default / Shortcut (단축키 kbd 지원) / Formatted (제목 + 2번째 보조 설명 라인)
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 페이드 & 스케일 진입 모션
 * - 방향별 화살표 인디케이터 (arrow) 및 WAI-ARIA role="tooltip" 접근성 지원
 */
export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content"> {
  /** 툴팁 내용 / 제목 */
  content: React.ReactNode;
  /** 2번째 보조 설명 줄 (Formatted 타입) */
  description?: React.ReactNode;
  /** 단축키 텍스트 (Shortcut 타입, 예: '⌘K', 'Ctrl+S') */
  shortcut?: string;
  /** 방향 */
  side?: "top" | "right" | "bottom" | "left";
  /** 방향 화살표 표시 여부 */
  arrow?: boolean;
  /** 마우스 커서를 따라다니는 툴팁 모드 */
  withCursor?: boolean;
  /** 커서 기준 칩 위치 */
  cursorPlacement?: "right" | "left" | "middle";
}

const sidePos: Record<NonNullable<TooltipProps["side"]>, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

const arrowPos: Record<NonNullable<TooltipProps["side"]>, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-t-neutral-900 border-x-transparent border-b-transparent dark:border-t-neutral-100",
  bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-neutral-900 border-x-transparent border-t-transparent dark:border-b-neutral-100",
  left: "left-full top-1/2 -translate-y-1/2 border-l-neutral-900 border-y-transparent border-r-transparent dark:border-l-neutral-100",
  right: "right-full top-1/2 -translate-y-1/2 border-r-neutral-900 border-y-transparent border-l-transparent dark:border-r-neutral-100",
};

const cursorPos: Record<
  NonNullable<TooltipProps["cursorPlacement"]>,
  { dx: number; dy: number; transform: string }
> = {
  right: { dx: 24, dy: 10, transform: "translateY(-50%)" },
  left: { dx: -18, dy: 10, transform: "translate(-100%, -50%)" },
  middle: { dx: 0, dy: -14, transform: "translate(-50%, -100%)" },
};

/**
 * Figma "Cursor / Arrow"(9695:27060) 마우스 커서 그래픽 (갤러리/데모 호환용)
 */
function TooltipCursorArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 30"
      className={cn("size-[30px]", className)}
      aria-hidden
      style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.25))" }}
    >
      <path d="M11 21.02V5L22.59 16.62H15.81L15.4 16.74L11 21.02Z" fill="white" />
      <path d="M20.08 21.69L16.48 23.22L11.8 12.13L15.48 10.58L20.08 21.69Z" fill="white" />
      <path d="M15.6526 13.6347L13.8085 14.4088L16.9048 21.7853L18.7489 21.0112L15.6526 13.6347Z" fill="black" />
      <path d="M12 7.41V18.6L14.97 15.73L15.4 15.59H20.16L12 7.41Z" fill="black" />
    </svg>
  );
}

const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      className,
      content,
      description,
      shortcut,
      side = "top",
      arrow = true,
      withCursor = false,
      cursorPlacement = "right",
      children,
      ...props
    },
    ref
  ) => {
    const tooltipId = React.useId();
    const [dismissed, setDismissed] = React.useState(false);
    const [cursor, setCursor] = React.useState<{ x: number; y: number } | null>(null);
    const wrapperRef = React.useRef<HTMLSpanElement>(null);
    React.useImperativeHandle(ref, () => wrapperRef.current as HTMLSpanElement);

    const trigger = React.isValidElement(children)
      ? React.cloneElement(children as React.ReactElement, { "aria-describedby": tooltipId })
      : children;

    const pos = withCursor && cursor ? cursorPos[cursorPlacement] : null;

    return (
      <span
        ref={wrapperRef}
        aria-describedby={React.isValidElement(children) ? undefined : tooltipId}
        onKeyDown={(e) => {
          if (e.key === "Escape") setDismissed(true);
        }}
        onMouseEnter={() => setDismissed(false)}
        onMouseLeave={() => {
          setDismissed(false);
          if (withCursor) setCursor(null);
        }}
        onFocus={() => setDismissed(false)}
        onBlur={() => setDismissed(false)}
        onMouseMove={
          withCursor
            ? (e) => {
                const rect = wrapperRef.current?.getBoundingClientRect();
                if (rect) setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }
            : undefined
        }
        className={cn("group relative inline-flex", className)}
        {...props}
      >
        {trigger}
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-50 flex flex-col gap-0.5 rounded-[8px] bg-neutral-900 px-3 py-1.5 text-xs text-white shadow-md dark:bg-neutral-100 dark:text-neutral-900",
            "opacity-0 scale-95 transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] will-change-[opacity,transform]",
            !dismissed && "group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100",
            pos ? "transition-none" : sidePos[side]
          )}
          style={
            pos && cursor
              ? {
                  left: cursor.x + pos.dx,
                  top: cursor.y + pos.dy,
                  transform: pos.transform,
                }
              : undefined
          }
          data-node-id="1953:11601"
        >
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-medium leading-4">{content}</span>
            {shortcut && (
              <kbd className="inline-flex h-4 items-center justify-center rounded bg-white/20 px-1 text-[10px] font-semibold text-white/90 dark:bg-neutral-900/10 dark:text-neutral-900">
                {shortcut}
              </kbd>
            )}
          </span>
          {description && (
            <span className="text-[11px] leading-tight text-white/75 dark:text-neutral-700 whitespace-nowrap">
              {description}
            </span>
          )}
          {arrow && !pos && (
            <span
              aria-hidden="true"
              className={cn("absolute size-0 border-4 pointer-events-none", arrowPos[side])}
            />
          )}
        </span>
      </span>
    );
  }
);
Tooltip.displayName = "Tooltip";

export { Tooltip, TooltipCursorArrow };
