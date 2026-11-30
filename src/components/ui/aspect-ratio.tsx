import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * AspectRatio — P.V UI Kit Aspect Ratio 컴포넌트 세트 (Page 1953:31292, Node 1953:31310).
 * 콘텐츠(이미지, 비디오 등)를 지정한 가로:세로 비율 상자에 맞춰 자른다.
 *
 * 주요 비율: 16:9, 9:16, 21:9, 1:1, 4:3, 16:10 등
 * 상자: rounded-[10px] + overflow hidden
 */
export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 가로:세로 비율 — "16:9" 형태 문자열 또는 숫자(예: 16 / 9). 기본 "16:9" */
  ratio?: number | `${number}:${number}`;
  /** 하단 페이드아웃 마스크 */
  mask?: boolean;
}

/** "W:H" 문자열 또는 숫자를 숫자 비율로 변환 */
function parseRatio(ratio: number | string): number {
  if (typeof ratio === "number") {
    return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  }
  const [w, h] = ratio.split(":").map(Number);
  return Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0 ? w / h : 1;
}

const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ className, ratio = "16:9", mask = false, style, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden rounded-[10px]",
        mask &&
          "[mask-image:linear-gradient(to_bottom,#000_50%,transparent_100%)]",
        className
      )}
      style={{ aspectRatio: parseRatio(ratio), ...style }}
      data-node-id="1953:31310"
      {...props}
    >
      <div className="absolute inset-0 [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover">
        {children}
      </div>
    </div>
  )
);
AspectRatio.displayName = "AspectRatio";

export { AspectRatio };
