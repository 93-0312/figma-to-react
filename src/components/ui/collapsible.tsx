import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * Collapsible — P.V UI Kit Collapsible (Page 1953:9010).
 *
 * P.V UI Kit 스펙:
 * - 버튼 트리거로 패널 접기/펼치기
 * - ChevronDownIcon 180도 회전 (200ms cubic-bezier(0.2, 0, 0, 1))
 * - 제어/비제어 (open / defaultOpen / onOpenChange)
 * - WAI-ARIA aria-expanded 접근성 지원
 */
export interface CollapsibleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 트리거에 표시할 제목 */
  title: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  ({ className, title, open, defaultOpen = false, onOpenChange, disabled, children, ...props }, ref) => {
    const isControlled = open !== undefined;
    const [internal, setInternal] = React.useState(defaultOpen);
    const isOpen = isControlled ? open : internal;

    return (
      <div ref={ref} data-node-id="1953:9010" className={cn("w-full", className)} {...props}>
        <button
          type="button"
          aria-expanded={isOpen}
          disabled={disabled}
          onClick={() => {
            if (!isControlled) setInternal((v) => !v);
            onOpenChange?.(!isOpen);
          }}
          className={cn(
            "flex w-full items-center justify-between gap-2 py-2 text-left text-sm font-medium text-foreground outline-none",
            "transition-colors hover:text-primary",
            "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:rounded-[8px]",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          <span className="min-w-0 flex-1">{title}</span>
          <ChevronDownIcon
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              isOpen && "rotate-180 text-foreground"
            )}
          />
        </button>
        {isOpen && (
          <div className="pt-2 text-xs leading-normal text-muted-foreground animate-in fade-in duration-200">
            {children}
          </div>
        )}
      </div>
    );
  }
);
Collapsible.displayName = "Collapsible";

export { Collapsible };
