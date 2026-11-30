import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Tabs — P.V UI Kit Tabs (Node 1953:12386, Page 1953:9037).
 *
 * P.V UI Kit 스펙:
 * - 2가지 스타일: Default (Segmented 알약형) / Line (하단 밑줄형)
 * - 3가지 규격: Small (26px) / Default (35px) / Large (40px)
 * - 탭 아이템 확장: Icon 슬롯, Counter 뱃지 슬롯 지원
 * - SEED Design 150ms cubic-bezier(0.2, 0, 0, 1) 인터랙션 및 햅틱 축소 (active:scale-[0.97])
 * - WAI-ARIA role="tablist"/"tab"/"tabpanel", 방향키 자동 탐색 (Roving tabindex) 완전 지원
 */
type TabsVariant = "default" | "line";
type TabsSize = "sm" | "default" | "lg";

interface TabsContextValue {
  value?: string;
  setValue: (v: string) => void;
  variant: TabsVariant;
  size: TabsSize;
  baseId: string;
}

const idSafe = (v: string) => v.replace(/\s+/g, "_");
const TabsContext = React.createContext<TabsContextValue | null>(null);
const useTabs = () => {
  const c = React.useContext(TabsContext);
  if (!c) throw new Error("Tabs components must be used within <Tabs>");
  return c;
};

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
  size?: TabsSize;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      variant = "default",
      size = "default",
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const current = isControlled ? value : internal;
    const baseId = React.useId();

    return (
      <TabsContext.Provider
        value={{
          value: current,
          variant,
          size,
          baseId,
          setValue: (v) => {
            if (!isControlled) setInternal(v);
            onValueChange?.(v);
          },
        }}
      >
        <div
          ref={ref}
          data-node-id="1953:12386"
          className={cn("flex flex-col gap-3", className)}
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: TabsSize;
}

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, size: propSize, ...props }, ref) => {
    const { variant, size: ctxSize } = useTabs();
    const size = propSize ?? ctxSize;

    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(
          "inline-flex items-center",
          variant === "default"
            ? cn(
                "rounded-[10px] bg-secondary/80 p-1 text-muted-foreground",
                size === "sm" && "h-7 p-0.5",
                size === "default" && "h-9",
                size === "lg" && "h-11 p-1.5"
              )
            : "gap-4 border-b border-border text-muted-foreground",
          className
        )}
        {...props}
      />
    );
  }
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  /** 아이콘 슬롯 */
  icon?: React.ReactNode;
  /** 숫자 또는 카운터 슬롯 */
  count?: number | string;
}

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, icon, count, children, ...props }, ref) => {
    const { value: current, setValue, variant, size, baseId } = useTabs();
    const active = current === value;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${baseId}-tab-${idSafe(value)}`}
        aria-selected={active}
        aria-controls={`${baseId}-panel-${idSafe(value)}`}
        tabIndex={active || current === undefined ? 0 : -1}
        data-state={active ? "active" : "inactive"}
        data-value={value}
        onClick={() => setValue(value)}
        onKeyDown={(e) => {
          const list = e.currentTarget.closest('[role="tablist"]');
          if (!list) return;
          const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'));
          const idx = tabs.indexOf(e.currentTarget);
          let next: HTMLButtonElement | undefined;
          if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
          else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
          else if (e.key === "Home") next = tabs[0];
          else if (e.key === "End") next = tabs[tabs.length - 1];
          if (!next) return;
          e.preventDefault();
          next.focus();
          if (next.dataset.value != null) setValue(next.dataset.value);
        }}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium select-none outline-none",
          "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-1 focus-visible:ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-50",
          "active:scale-[0.97]",
          // 크기별 폰트 & 패딩
          size === "sm" && "px-2 py-0.5 text-xs",
          size === "default" && "px-3 py-1 text-sm",
          size === "lg" && "px-4 py-1.5 text-base",
          // 스타일별 액티브 표시
          variant === "default"
            ? cn(
                "rounded-[8px]",
                active
                  ? "bg-card text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )
            : cn(
                "-mb-px border-b-2 font-medium",
                active
                  ? "border-primary text-foreground font-semibold"
                  : "border-transparent text-muted-foreground hover:border-neutral-300 hover:text-foreground"
              ),
          className
        )}
        data-node-id="1953:11877"
        {...props}
      >
        {icon && <span className="inline-flex shrink-0 [&>svg]:size-4">{icon}</span>}
        <span>{children}</span>
        {count !== undefined && (
          <span
            className={cn(
              "inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none",
              active
                ? "bg-secondary text-foreground"
                : "bg-secondary/60 text-muted-foreground"
            )}
          >
            {count}
          </span>
        )}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}
const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const { value: current, baseId } = useTabs();
    if (current !== value) return null;
    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${baseId}-panel-${idSafe(value)}`}
        aria-labelledby={`${baseId}-tab-${idSafe(value)}`}
        className={cn(
          "text-sm text-foreground outline-none transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          className
        )}
        {...props}
      />
    );
  }
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
