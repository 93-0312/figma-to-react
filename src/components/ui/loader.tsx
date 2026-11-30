import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { SpinnerIcon } from "./icons";

/**
 * Loader — P.V UI Kit Spinner & Loading Indicator (Node 1953:14612, Page 1953:9033).
 *
 * P.V UI Kit 스펙:
 * - Lucide 기반 공식 SpinnerIcon 연동
 * - indeterminate 모드 (회전 스피너) 및 determinate 모드 (원형 진행률 인디케이터)
 * - 24px (md), 48px (lg) 규격 지원
 */
const loaderVariants = cva("shrink-0", {
  variants: {
    size: {
      md: "size-6",
      lg: "size-12",
      sm: "size-4",
    },
  },
  defaultVariants: { size: "md" },
});

export interface LoaderProps
  extends React.SVGAttributes<SVGSVGElement>,
    VariantProps<typeof loaderVariants> {
  /** true 면 진행률 표시(determinate), false 면 무한 스피너 */
  determinate?: boolean;
  /** 진행률 0~100 (determinate 일 때만 사용) */
  value?: number;
}

const Loader = React.forwardRef<SVGSVGElement, LoaderProps>(
  ({ className, size = "md", determinate = false, value = 0, ...props }, ref) => {
    const frac = Math.min(100, Math.max(0, value)) / 100;

    if (!determinate) {
      return (
        <SpinnerIcon
          ref={ref}
          role="status"
          aria-label="로딩 중"
          data-node-id="1953:14612"
          className={cn(
            "animate-spin text-current",
            loaderVariants({ size }),
            className
          )}
          {...props}
        />
      );
    }

    const progressProps = {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(frac * 100),
    } as const;

    const r = size === "lg" ? 18 : 9;
    const strokeWidth = size === "lg" ? 4 : 2;
    const viewBox = size === "lg" ? "0 0 48 48" : "0 0 24 24";
    const center = size === "lg" ? 24 : 12;
    const circumference = 2 * Math.PI * r;

    return (
      <svg
        ref={ref}
        viewBox={viewBox}
        fill="none"
        data-node-id="1953:14612"
        className={cn(loaderVariants({ size }), className)}
        {...progressProps}
        {...props}
      >
        <circle
          cx={center}
          cy={center}
          r={r}
          strokeWidth={strokeWidth}
          className="stroke-border"
        />
        <circle
          cx={center}
          cy={center}
          r={r}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference * frac} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          className="transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
        />
      </svg>
    );
  }
);
Loader.displayName = "Loader";

export { Loader, loaderVariants };
