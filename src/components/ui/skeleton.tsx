import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Skeleton — P.V UI Kit Skeleton (Node 1957:49254, Page 1953:9031).
 *
 * P.V UI Kit 스펙:
 * - 로딩 플레이스홀더 프리미티브 (animate-pulse)
 * - 배경: bg-secondary (라이트 #f5f5f5 / 다크 #262626)
 * - 8px 반경 (rounded-[8px])
 */
export type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-node-id="1957:49254"
      className={cn("animate-pulse rounded-[8px] bg-secondary", className)}
      {...props}
    />
  )
);
Skeleton.displayName = "Skeleton";

export { Skeleton };
