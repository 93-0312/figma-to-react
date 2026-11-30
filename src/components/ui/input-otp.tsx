import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * InputOTP — P.V UI Kit Input OTP 컴포넌트 (Page 1999:15927, Node 1999:16048).
 * 슬롯형 OTP(One-Time Password) 인증번호 입력.
 *
 * 구조: [title] + [슬롯 행: InputOTPGroup > InputOTPSlot×N (+ InputOTPSeparator)] + [belowText].
 * - Size: Extra small (22px), Small (28px), Default (32px), Large (36px).
 * - Position: Default (독립 rounded-[10px]), Left, Middle, Right (연결형 그룹).
 * - SEED 모션: 150ms cubic-bezier(0.2, 0, 0, 1) 포커스 링 애니메이션.
 */

type OtpSize = "xs" | "sm" | "default" | "lg";

interface OtpContextValue {
  size: OtpSize;
  disabled?: boolean;
}

const OtpContext = React.createContext<OtpContextValue>({ size: "default" });

export interface InputOTPProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 크기: xs(22px), sm(28px), default(32px), lg(36px) */
  size?: OtpSize;
  /** 구버전 호환용 (true=lg, false=default) */
  isLarge?: boolean;
  /** 상단 제목 텍스트 */
  title?: string;
  /** 제목 표시 여부 */
  showTitle?: boolean;
  /** 하단 안내 텍스트 */
  belowText?: string;
  /** 하단 안내 표시 여부 */
  showBelowText?: boolean;
  /** 비활성화 */
  disabled?: boolean;
}

const InputOTP = React.forwardRef<HTMLDivElement, InputOTPProps>(
  (
    {
      className,
      size,
      isLarge,
      title = "Verification code",
      showTitle = true,
      belowText = "Enter the 6-digit code sent to your email.",
      showBelowText = true,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const resolvedSize: OtpSize = size ?? (isLarge ? "lg" : "default");

    return (
      <OtpContext.Provider value={{ size: resolvedSize, disabled }}>
        <div
          ref={ref}
          className={cn("flex flex-col items-center gap-2", className)}
          data-node-id="1999:16048"
          {...props}
        >
          {showTitle ? (
            <p className="w-full text-center text-sm font-medium leading-5 text-foreground">
              {title}
            </p>
          ) : null}
          <div className="flex items-center justify-center gap-2">{children}</div>
          {showBelowText ? (
            <p className="w-full text-center text-xs leading-4 text-muted-foreground">
              {belowText}
            </p>
          ) : null}
        </div>
      </OtpContext.Provider>
    );
  }
);
InputOTP.displayName = "InputOTP";

/** InputOTPGroup — 연결형 슬롯 묶음 (예: 3자리 그룹) */
const InputOTPGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("inline-flex items-center", className)} {...props} />
  )
);
InputOTPGroup.displayName = "InputOTPGroup";

const slotVariants = cva(
  "relative flex shrink-0 items-center justify-center border bg-card text-foreground transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] font-medium",
  {
    variants: {
      size: {
        xs: "size-[22px] text-xs",
        sm: "size-7 text-xs",
        default: "size-8 text-sm",
        lg: "size-9 text-base",
      },
      position: {
        default: "rounded-[10px]",
        left: "rounded-l-[10px] rounded-r-none border-r-0",
        middle: "rounded-none border-r-0",
        right: "rounded-r-[10px] rounded-l-none",
      },
      active: {
        true: "z-10 border-primary ring-2 ring-primary/20",
        false: "border-input",
      },
      hasError: {
        true: "border-destructive text-destructive z-10",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      position: "default",
      active: false,
      hasError: false,
    },
  }
);

export interface InputOTPSlotProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Omit<VariantProps<typeof slotVariants>, "size"> {
  /** 표시할 글자(채워진 숫자). 없으면 빈 슬롯 */
  char?: React.ReactNode;
  /** 사이즈 오버라이드 */
  size?: OtpSize;
  /** 구버전 호환용 */
  isLarge?: boolean;
}

const InputOTPSlot = React.forwardRef<HTMLDivElement, InputOTPSlotProps>(
  (
    {
      className,
      char,
      active = false,
      hasError = false,
      position = "default",
      size,
      isLarge,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(OtpContext);
    const resolvedSize: OtpSize = size ?? (isLarge ? "lg" : ctx.size);

    return (
      <div
        ref={ref}
        className={cn(
          slotVariants({ size: resolvedSize, position, active, hasError }),
          ctx.disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        {...props}
      >
        {char != null ? <span className="text-center">{char}</span> : null}
      </div>
    );
  }
);
InputOTPSlot.displayName = "InputOTPSlot";

/** InputOTPSeparator — 슬롯 그룹 사이의 구분 대시 */
const InputOTPSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    className={cn("flex w-3 shrink-0 items-center justify-center", className)}
    {...props}
  >
    <div className="h-0.5 w-full rounded-full bg-border" />
  </div>
));
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, slotVariants };
