import * as React from "react";
import { cn } from "../../lib/utils";
import { Separator } from "./separator";

/**
 * Toolbar — P.V UI Kit Button Group & Toolbar (Node 1953:27616, Page 1953:9006).
 *
 * P.V UI Kit 스펙 & SEED Design 인터랙션:
 * - rounded-[10px] 테두리 카드 컨테이너 (border border-border bg-card p-1 shadow-xs)
 * - 버튼, 토글, 인풋, 구분선 등 도구 컨트롤 합성 지원
 * - role="toolbar", roving tabindex(화살표 키 탐색), WAI-ARIA 완전 지원
 */
export interface ToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 접근성 라벨 */
  "aria-label"?: string;
}

const FOCUSABLE =
  'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(
  ({ className, onKeyDown, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );

    const moveFocus = (dir: 1 | -1 | "first" | "last") => {
      const items = Array.from(
        innerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      if (dir === "first") return items[0].focus();
      if (dir === "last") return items[items.length - 1].focus();
      const idx = items.findIndex((el) => el === document.activeElement);
      if (idx === -1) return;
      items[(idx + dir + items.length) % items.length].focus();
    };

    return (
      <div
        ref={mergeRef}
        role="toolbar"
        aria-orientation="horizontal"
        data-node-id="1953:27616"
        className={cn(
          "inline-flex items-center gap-1 rounded-[10px] border border-border bg-card p-1 shadow-xs transition-colors",
          className
        )}
        onKeyDown={(e) => {
          const inText =
            e.target instanceof HTMLElement &&
            (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
          if (!inText) {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              moveFocus(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              moveFocus(-1);
            } else if (e.key === "Home") {
              e.preventDefault();
              moveFocus("first");
            } else if (e.key === "End") {
              e.preventDefault();
              moveFocus("last");
            }
          }
          onKeyDown?.(e);
        }}
        {...props}
      />
    );
  }
);
Toolbar.displayName = "Toolbar";

export interface ToolbarSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: 4 | 8;
}

const ToolbarSeparator = React.forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
  ({ className, spacing = 8, ...props }, ref) => (
    <Separator
      ref={ref}
      orientation="vertical"
      className={cn("h-5", spacing === 8 ? "mx-1.5" : "mx-1", className)}
      {...props}
    />
  )
);
ToolbarSeparator.displayName = "ToolbarSeparator";

export { Toolbar, ToolbarSeparator };
