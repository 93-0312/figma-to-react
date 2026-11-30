import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { SpinnerIcon } from "./icons";

/**
 * Badge — P.V UI Kit Badge (Node 1953:31170, Page 1953:9003).
 *
 * P.V UI Kit 공식 스펙:
 * - 5종 Variant: Primary / Secondary / Outline / Ghost / Destructive
 * - Left Icon, Right Icon, Spinner 로딩 슬롯
 * - 20px 컴팩트 알약(pill) 규격 및 SEED 마이크로 인터랙션 (클릭 시 햅틱 피드백 active:scale-95)
 */
const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-full font-medium whitespace-nowrap select-none " +
    "transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-1 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground border-transparent shadow-xs hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground border-transparent hover:bg-neutral-200 dark:hover:bg-neutral-700",
        outline: "border border-border bg-background text-foreground hover:bg-secondary/60",
        ghost: "bg-transparent text-foreground hover:bg-secondary/80",
        destructive: "bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20",
      },
      size: {
        sm: "h-[18px] px-1.5 text-[11px] leading-none",
        default: "h-5 px-2 py-0.5 text-xs leading-[14px]",
        lg: "h-6 px-2.5 text-xs leading-[14px]",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    Omit<VariantProps<typeof badgeVariants>, "variant"> {
  /** P.V UI Kit 5종 변형 */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  /** 레거시 호환용 컬러 속성 (생략 가능) */
  color?: "info" | "neutral" | "destructive" | "success" | "warning";
  /** 좌측 아이콘 슬롯 */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 슬롯 */
  rightIcon?: React.ReactNode;
  /** 로딩 스피너 표시 여부 */
  loading?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant,
      color,
      size = "default",
      leftIcon,
      rightIcon,
      loading = false,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    // 레거시 color 속성을 P.V UI Kit variant로 호환 매핑
    let resolvedVariant: "primary" | "secondary" | "outline" | "ghost" | "destructive" = variant ?? "secondary";
    if (!variant && color) {
      if (color === "info") resolvedVariant = "primary";
      else if (color === "destructive") resolvedVariant = "destructive";
      else resolvedVariant = "secondary";
    }

    const isClickable = Boolean(onClick);

    return (
      <span
        ref={ref}
        data-node-id="1953:31170"
        className={cn(
          badgeVariants({ variant: resolvedVariant, size }),
          isClickable && "cursor-pointer active:scale-95",
          className
        )}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <SpinnerIcon className="size-3 animate-spin shrink-0" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0 [&>svg]:size-3">{leftIcon}</span>
        )}
        <span>{children}</span>
        {rightIcon && <span className="inline-flex shrink-0 [&>svg]:size-3">{rightIcon}</span>}
      </span>
    );
  }
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
