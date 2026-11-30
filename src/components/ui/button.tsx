import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Spinner } from "./spinner";

/**
 * Button — Figma "P.V UI Kit" Button 컴포넌트(node 1953:29720)를 옮긴 React 컴포넌트.
 *
 * 6가지 타입(Primary/Secondary/Outline/Ghost/Destructive/Link) × 4가지 사이즈(Extra small/Small/Default/Large)
 * 매트릭스를 그대로 재현하며, 모든 색상/간격/타이포는 Figma 디자인 토큰에 1:1 매핑된다.
 * 좌/우 아이콘 슬롯(icon, rightIcon), 로딩 스피너(loading, spinner), 알약 형태(pill), 에러 상태(invalid)를 지원한다.
 *
 * @see https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-29720
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap border font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90",
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/80",
        outline:
          "border-border bg-card text-foreground hover:bg-secondary/50 active:bg-secondary/50",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-secondary active:bg-secondary",
        destructive:
          "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/20",
        "destructive-tinted":
          "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/20",
        link:
          "border-transparent bg-transparent text-foreground underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-[22px] min-w-[22px] rounded-radius-lg px-2 text-xs gap-1.5 [&_svg]:size-3.5",
        sm: "h-7 min-w-7 rounded-radius-lg px-2.5 text-sm gap-1.5 [&_svg]:size-4",
        default: "h-8 min-w-8 rounded-radius px-2.5 text-sm gap-1.5 [&_svg]:size-4",
        md: "h-8 min-w-8 rounded-radius px-2.5 text-sm gap-1.5 [&_svg]:size-4",
        lg: "h-9 min-w-9 rounded-radius px-3 text-sm gap-1.5 [&_svg]:size-4",
        xl: "h-10 min-w-10 rounded-radius px-3.5 text-base gap-2 [&_svg]:size-5",
      },
      invalid: {
        true: "border-destructive text-destructive focus-visible:ring-destructive shadow-[0_0_0_2px_rgba(254,202,202,1)]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** 좌측 아이콘 (예: <PlusIcon />) — Figma "Show left icon" */
  icon?: React.ReactNode;
  /** 우측 아이콘 — Figma "Show right icon" */
  rightIcon?: React.ReactNode;
  /** 로딩 상태 여부 — 활성화 시 스피너 표시 및 클릭 비활성화 */
  loading?: boolean;
  /** 커스텀 스피너 컴포넌트 — Figma "Show spinner" */
  spinner?: React.ReactNode;
  /** 알약(rounded-full) 형태 */
  pill?: boolean;
  /** 에러/무효 상태 — Figma "State=Invalid" */
  invalid?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      type = "button",
      icon,
      rightIcon,
      loading,
      spinner,
      pill,
      invalid,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const showSpinner = loading || Boolean(spinner);
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(
          buttonVariants({ variant, size, invalid }),
          pill && "!rounded-radius-full",
          className
        )}
        data-node-id="1953:29720"
        {...props}
      >
        {showSpinner ? (
          <span className="inline-flex shrink-0">
            {spinner || <Spinner size="sm" />}
          </span>
        ) : icon ? (
          <span className="inline-flex shrink-0 opacity-80">{icon}</span>
        ) : null}
        {children != null ? (
          <span data-label className="truncate">
            {children}
          </span>
        ) : null}
        {rightIcon && !showSpinner ? (
          <span className="inline-flex shrink-0 opacity-80">{rightIcon}</span>
        ) : null}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
