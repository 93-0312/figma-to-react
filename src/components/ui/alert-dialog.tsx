import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./dialog";
import { ActionButton } from "./action-button";
import { useControllableOpen } from "./overlay";
import { AlertTriangleIcon } from "./icons";
import { cn } from "../../lib/utils";

/**
 * P.V UI Kit AlertDialog — Figma Node 1953:32398 (Page 1953:9001 "Alert Dialog •")
 *
 * - SEED 규격: ActionButton 및 햅틱 인터랙션 연동
 * - Figma 스펙:
 *   - Variant: Regular / Destructive
 *   - Size: Small / Regular
 *   - Show decorative icon: 경고/주의 아이콘 지원
 */
export interface AlertDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  cancelText?: React.ReactNode;
  actionText?: React.ReactNode;
  onAction?: () => void;
  onCancel?: () => void;
  destructive?: boolean;
  /** 상단 장식 아이콘 표시 여부 (기본값: false, destructive일 때 기본 AlertTriangle) */
  showIcon?: boolean;
  icon?: React.ReactNode;
  /** 패널(DialogContent)에 병합되는 클래스 */
  className?: string;
  children?: React.ReactNode;
}

const AlertDialog = React.forwardRef<HTMLDivElement, AlertDialogProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      title,
      description,
      cancelText = "취소",
      actionText = "확인",
      onAction,
      onCancel,
      destructive = false,
      showIcon = false,
      icon,
      className,
      children,
    },
    ref
  ) => {
    const [o, setO] = useControllableOpen(open, defaultOpen, onOpenChange);

    const defaultIcon = destructive ? (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-2">
        <AlertTriangleIcon size={20} />
      </span>
    ) : null;

    return (
      <Dialog open={o} onOpenChange={setO} role="alertdialog" dismissable={false}>
        <DialogContent ref={ref} showClose={false} className={cn("max-w-[400px]", className)}>
          <DialogHeader className="items-start">
            {(showIcon || destructive) && (icon ?? defaultIcon)}
            <DialogTitle>{title}</DialogTitle>
            {description != null && <DialogDescription>{description}</DialogDescription>}
            {children}
          </DialogHeader>
          <DialogFooter className="gap-2">
            <ActionButton
              variant="neutralWeak"
              size="small"
              onClick={() => {
                onCancel?.();
                setO(false);
              }}
            >
              {cancelText}
            </ActionButton>
            <ActionButton
              variant={destructive ? "criticalSolid" : "brandSolid"}
              size="small"
              onClick={() => {
                onAction?.();
                setO(false);
              }}
            >
              {actionText}
            </ActionButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
);
AlertDialog.displayName = "AlertDialog";

export { AlertDialog };
