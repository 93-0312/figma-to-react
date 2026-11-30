import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { SpinnerIcon } from "./icons";

/**
 * Spinner — P.V UI Kit Spinner (Node 1953:14612, Page 1953:9033).
 *
 * P.V UI Kit 스펙:
 * - Lucide 1.0 기반 공식 SpinnerIcon 연동 + animate-spin 회전
 * - 3가지 규격: Small (12px) / Default (16px) / Large (24px)
 * - role="status", aria-label="로딩 중" 접근성 지원
 */
const spinnerVariants = cva("animate-spin text-current", {
  variants: {
    size: {
      sm: "size-3",
      default: "size-4",
      md: "size-4",
      lg: "size-6",
    },
  },
  defaultVariants: { size: "default" },
});

export interface SpinnerProps
  extends React.SVGAttributes<SVGSVGElement>,
    VariantProps<typeof spinnerVariants> {}

const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size = "default", ...props }, ref) => (
    <SpinnerIcon
      ref={ref}
      role="status"
      aria-label="로딩 중"
      data-node-id="1953:14612"
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
);
Spinner.displayName = "Spinner";

export { Spinner, spinnerVariants };
