import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import {
  InfoIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  AlertCircleIcon,
  CloseIcon,
} from "./icons";

/**
 * Alert — P.V UI Kit Alert (Node 1953:32858, Page 1953:9000).
 *
 * P.V UI Kit 스펙:
 * - 10px 라운딩 카드 (rounded-[10px])
 * - Type: Neutral(기본) / Error / Success / Warning / Info
 * - 상태별 공식 Lucide 아이콘 연동
 * - Title, Description, Action button 및 Dismiss(onClose) 슬롯
 */
const alertVariants = cva(
  "relative flex w-full flex-wrap items-start justify-between gap-3 rounded-[10px] border p-3.5 text-sm transition-colors",
  {
    variants: {
      type: {
        neutral: "border-border bg-card text-foreground [&_[data-alert-icon]]:text-foreground",
        default: "border-border bg-card text-foreground [&_[data-alert-icon]]:text-foreground",
        error: "border-destructive/30 bg-destructive/[0.04] text-foreground dark:bg-destructive/[0.08] [&_[data-alert-icon]]:text-destructive",
        success: "border-success/30 bg-success/[0.04] text-foreground dark:bg-success/[0.08] [&_[data-alert-icon]]:text-success",
        warning: "border-warning/30 bg-warning/[0.04] text-foreground dark:bg-warning/[0.08] [&_[data-alert-icon]]:text-warning",
        info: "border-info/30 bg-info/[0.04] text-foreground dark:bg-info/[0.08] [&_[data-alert-icon]]:text-info",
      },
    },
    defaultVariants: { type: "neutral" },
  }
);

export function StatusIcon({ type }: { type: NonNullable<VariantProps<typeof alertVariants>["type"]> }) {
  if (type === "error") return <AlertCircleIcon className="size-4" />;
  if (type === "success") return <CheckCircleIcon className="size-4" />;
  if (type === "warning") return <AlertTriangleIcon className="size-4" />;
  return <InfoIcon className="size-4" />;
}

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** 커스텀 아이콘 (false 전달 시 숨김) */
  icon?: React.ReactNode | false;
  /** 우측 액션 버튼 슬롯 */
  action?: React.ReactNode;
  /** 닫기 핸들러 */
  onClose?: () => void;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      type = "neutral",
      title,
      description,
      icon,
      action,
      onClose,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedType = type ?? "neutral";
    const contentText = title ?? children;
    const subText = title ? (description ?? children) : description;

    return (
      <div
        ref={ref}
        role="alert"
        data-node-id="1953:32858"
        className={cn(alertVariants({ type: resolvedType }), className)}
        {...props}
      >
        <div className="flex min-w-0 flex-1 items-start gap-2.5">
          {icon !== false && (
            <span data-alert-icon className="mt-0.5 inline-flex shrink-0 [&>svg]:size-4">
              {icon ?? <StatusIcon type={resolvedType} />}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {contentText != null && (
              <p className="text-sm font-semibold leading-5 text-foreground">{contentText}</p>
            )}
            {subText != null && subText !== contentText && (
              <p className="text-xs leading-normal text-muted-foreground">{subText}</p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {action}
          {onClose && (
            <button
              type="button"
              aria-label="알림 닫기"
              onClick={onClose}
              className="-mr-1 -mt-1 rounded-full p-1 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground active:scale-90"
            >
              <CloseIcon className="size-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }
);
Alert.displayName = "Alert";

export { Alert, alertVariants };
