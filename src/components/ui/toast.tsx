import * as React from "react";
import { cn } from "../../lib/utils";
import {
  CheckCircleIcon,
  AlertCircleIcon,
  AlertTriangleIcon,
  InfoIcon,
  SpinnerIcon,
  CloseIcon,
} from "./icons";

/**
 * Toast / Sonner — P.V UI Kit Sonner (Node 2047:14610, Page 2047:14487).
 *
 * P.V UI Kit 스펙:
 * - 4종 레이아웃: Simple / Loading / Line and button / Lines and button
 * - 카드 형태: 10px 반경(rounded-[10px]), border-border, bg-card, shadow-lg 플로팅
 * - 상태별 아이콘: Success / Error / Warning / Info / Loading (Lucide 기반 정식 아이콘)
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 스프링 슬라이드 & 페이드 모션
 */
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 알림 제목 (Line 1) */
  title?: React.ReactNode;
  /** 보조 설명 (Line 2) */
  description?: React.ReactNode;
  /** 토스트 유형 */
  type?: "default" | "success" | "info" | "warning" | "error" | "loading";
  /** 커스텀 아이콘 (false 전달 시 아이콘 숨김) */
  icon?: React.ReactNode | false;
  /** 우측 액션 버튼 슬롯 */
  action?: React.ReactNode;
  /** 닫기 핸들러 */
  onClose?: () => void;
}

const statusIcons = {
  default: null,
  success: <CheckCircleIcon className="size-4 text-success" />,
  error: <AlertCircleIcon className="size-4 text-destructive" />,
  warning: <AlertTriangleIcon className="size-4 text-warning" />,
  info: <InfoIcon className="size-4 text-info" />,
  loading: <SpinnerIcon className="size-4 animate-spin text-muted-foreground" />,
};

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      className,
      type = "default",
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
    let resolvedIcon: React.ReactNode = null;
    if (icon !== false) {
      resolvedIcon = icon ?? statusIcons[type];
    }

    const contentText = title ?? children;
    const subText = title ? (description ?? children) : description;

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        data-node-id="2047:14610"
        className={cn(
          "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-[10px] border border-border bg-card p-3.5 shadow-lg",
          "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      >
        {resolvedIcon && (
          <span className="mt-0.5 inline-flex shrink-0 [&>svg]:size-4">{resolvedIcon}</span>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {contentText != null && (
            <p className="text-sm font-medium leading-5 text-foreground">{contentText}</p>
          )}
          {subText != null && subText !== contentText && (
            <p className="text-xs leading-normal text-muted-foreground">{subText}</p>
          )}
        </div>

        {action && <div className="ml-1 shrink-0">{action}</div>}

        {onClose && (
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="ml-1 -mr-1 -mt-1 rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-95"
          >
            <CloseIcon className="size-3.5" />
          </button>
        )}
      </div>
    );
  }
);
Toast.displayName = "Toast";

export { Toast };
