import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Separator — P.V UI Kit Separator (Node 1953:14894, Page 1953:9028).
 *
 * P.V UI Kit 스펙:
 * - Direction: Horizontal (기본) / Vertical
 * - Spacing: None (0px) / Regular (8px 여백) / Spacious (16px 여백)
 * - 1px 라인 (bg-border)
 * - 접근성: decorative={false} 시 role="separator" 및 aria-orientation 전달
 */
export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** P.V UI Kit Spacing 변형: 여백 지원 */
  spacing?: "none" | "regular" | "spacious";
  /** 스크린리더 노출 여부 (기본 true: 장식용) */
  decorative?: boolean;
}

const spacingClasses: Record<"horizontal" | "vertical", Record<"none" | "regular" | "spacious", string>> = {
  horizontal: {
    none: "my-0",
    regular: "my-2",
    spacious: "my-4",
  },
  vertical: {
    none: "mx-0",
    regular: "mx-2",
    spacious: "mx-4",
  },
};

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    {
      className,
      orientation = "horizontal",
      spacing = "none",
      decorative = true,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      data-node-id="1953:14894"
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px min-h-4",
        spacingClasses[orientation][spacing],
        className
      )}
      {...props}
    />
  )
);
Separator.displayName = "Separator";

export { Separator };
