import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * ScrollArea — P.V UI Kit Scroll Area 컴포넌트 (Page 1953:9027, Node 1953:14936).
 * 커스텀 스크롤바 컨테이너.
 *
 * overflow-auto + 얇은 커스텀 스크롤바(thumb=muted-foreground/25, rounded-full).
 * rounded-[10px] 카드 테두리 및 부드러운 스크롤 인터랙션.
 */
export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 테두리/패딩 박스 스타일 적용(기본 true) */
  bordered?: boolean;
  /** 가로 스크롤 허용 (기본 false) */
  orientation?: "vertical" | "horizontal" | "both";
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, bordered = true, orientation = "vertical", children, ...props }, ref) => (
    <div
      ref={ref}
      data-node-id="1953:14936"
      className={cn(
        "max-h-[220px] select-text",
        orientation === "vertical" && "overflow-y-auto overflow-x-hidden",
        orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
        orientation === "both" && "overflow-auto",
        // P.V UI Kit 6px 커스텀 스크롤바
        "[scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar]:h-1.5",
        "[&::-webkit-scrollbar-track]:bg-transparent",
        "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground/25 hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/40",
        bordered && "rounded-[10px] border border-border px-4 py-3 bg-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
ScrollArea.displayName = "ScrollArea";

export { ScrollArea };
