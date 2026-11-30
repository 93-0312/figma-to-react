import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { SpinnerIcon } from "./icons";

/**
 * ActionButton Recipes — 시맨틱 액션 버튼 스타일 레시피.
 */
export const actionButtonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center relative select-none whitespace-nowrap outline-none font-medium text-center border cursor-pointer antialiased",
    // 탭/클릭 시 미세 축소 인터랙션 (150ms cubic-bezier)
    "active:scale-[0.98] transition-[scale,background-color,color,border-color,box-shadow,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
    // 포커스 링
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    // 비활성화
    "disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100",
  ].join(" "),
  {
    variants: {
      variant: {
        brandSolid:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
        neutralSolid:
          "border-transparent bg-neutral-900 text-white hover:bg-neutral-800 shadow-sm",
        neutralWeak:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        criticalSolid:
          "border-transparent bg-destructive text-white hover:bg-destructive/90 shadow-sm",
        criticalWeak:
          "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20",
        brandOutline:
          "border border-primary bg-transparent text-primary hover:bg-primary/[0.08]",
        neutralOutline:
          "border border-border bg-card text-foreground hover:bg-secondary/50 shadow-xs",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-secondary/60 active:bg-secondary",
      },
      size: {
        xsmall: "h-[26px] min-w-[26px] px-2 text-xs gap-1 rounded-radius-sm [&_svg]:size-3.5",
        small: "h-[32px] min-w-[32px] px-2.5 text-sm gap-1.5 rounded-radius-lg [&_svg]:size-4",
        medium: "h-[38px] min-w-[38px] px-3.5 text-sm font-semibold gap-1.5 rounded-radius [&_svg]:size-4",
        large: "h-[46px] min-w-[46px] px-4 text-base font-semibold gap-2 rounded-radius [&_svg]:size-5",
      },
      flexGrow: {
        true: "w-full flex-1",
      },
    },
    defaultVariants: {
      variant: "brandSolid",
      size: "medium",
      flexGrow: false,
    },
  }
);

/** 접두사 아이콘 슬롯 (children 또는 svg 프로퍼티 지원) */
export interface PrefixIconProps {
  children?: React.ReactNode;
  svg?: React.ReactNode;
  className?: string;
}
export const PrefixIcon: React.FC<PrefixIconProps> = ({ children, svg, className }) => (
  <span className={cn("inline-flex shrink-0 items-center justify-center", className)} aria-hidden="true">
    {children ?? svg}
  </span>
);

/** 접미사 아이콘 슬롯 (children 또는 svg 프로퍼티 지원) */
export interface SuffixIconProps {
  children?: React.ReactNode;
  svg?: React.ReactNode;
  className?: string;
}
export const SuffixIcon: React.FC<SuffixIconProps> = ({ children, svg, className }) => (
  <span className={cn("inline-flex shrink-0 items-center justify-center", className)} aria-hidden="true">
    {children ?? svg}
  </span>
);

export interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof actionButtonVariants> {
  /** 로딩 상태 여부 — 활성화 시 텍스트 영역에 스피너가 오버레이되고 비활성화됨 */
  loading?: boolean;
}

/**
 * ActionButton — 시맨틱 인터랙티브 액션 버튼 컴포넌트.
 */
export const ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(
  (
    {
      className,
      variant = "brandSolid",
      size = "medium",
      flexGrow = false,
      loading = false,
      disabled = false,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(actionButtonVariants({ variant, size, flexGrow }), className)}
        {...props}
      >
        {/* 로딩 스피너 (P.V UI Kit Lucide SpinnerIcon 연동) */}
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <SpinnerIcon
              size={size === "xsmall" ? 14 : size === "large" ? 20 : 16}
              className="animate-spin text-current"
            />
          </span>
        )}

        {/* 버튼 본문 (로딩 중에는 투명화 처리하여 레이아웃 시프트 방지) */}
        <span
          className={cn(
            "inline-flex items-center justify-center gap-[inherit] w-full",
            loading && "invisible"
          )}
        >
          {children}
        </span>
      </button>
    );
  }
);
ActionButton.displayName = "ActionButton";
