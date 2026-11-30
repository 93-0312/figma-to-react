import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Switch — P.V UI Kit Switch (Node 1953:13000, Page 1953:9035).
 * 
 * SEED Design 인터랙션:
 * - 200ms cubic-bezier(0.2, 0, 0, 1) 스프링 트랜지션
 * - 액티브 햅틱 피드백 (active:scale-[0.96])
 * - P.V UI Kit 2종 규격: Default (32×18, thumb 14px) / Small (24×14, thumb 10px) 및 확장 Large (44×24, thumb 20px)
 * - label / description 슬롯 및 완전한 접근성 (role="switch", aria-checked)
 */
const switchVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-[2px] outline-none " +
    "transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "disabled:cursor-not-allowed disabled:opacity-50 " +
    "active:scale-[0.96]",
  {
    variants: {
      size: {
        sm: "h-[14px] w-6",
        small: "h-[14px] w-6",
        md: "h-[18px] w-8",
        default: "h-[18px] w-8",
        lg: "h-6 w-11",
      },
      checked: {
        true: "bg-primary text-primary-foreground",
        false: "bg-neutral-200 dark:bg-neutral-800",
      },
    },
    defaultVariants: {
      size: "default",
      checked: false,
    },
  }
);

const thumbVariants = cva(
  "pointer-events-none block rounded-full bg-white dark:bg-neutral-100 shadow-sm " +
    "transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] will-change-transform",
  {
    variants: {
      size: {
        sm: "size-[10px] data-[state=checked]:translate-x-[10px] data-[state=unchecked]:translate-x-0",
        small: "size-[10px] data-[state=checked]:translate-x-[10px] data-[state=unchecked]:translate-x-0",
        md: "size-[14px] data-[state=checked]:translate-x-[14px] data-[state=unchecked]:translate-x-0",
        default: "size-[14px] data-[state=checked]:translate-x-[14px] data-[state=unchecked]:translate-x-0",
        lg: "size-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onChange">,
    VariantProps<typeof switchVariants> {
  /** 켜짐 상태 (제어). */
  checked?: boolean;
  /** 비제어 초기 상태. */
  defaultChecked?: boolean;
  /** 상태 변경 콜백. */
  onCheckedChange?: (checked: boolean) => void;
  /** 스위치 라벨 */
  label?: React.ReactNode;
  /** 보조 설명 */
  description?: React.ReactNode;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      size = "default",
      checked,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      disabled,
      label,
      description,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked);
    const isChecked = isControlled ? checked : internal;
    const state = isChecked ? "checked" : "unchecked";

    const generatedId = React.useId();
    const switchId = id ?? generatedId;

    const button = (
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        data-state={state}
        className={cn(switchVariants({ size, checked: isChecked }), className)}
        onClick={(e) => {
          if (disabled) return;
          if (!isControlled) setInternal((v) => !v);
          onCheckedChange?.(!isChecked);
          onClick?.(e);
        }}
        data-node-id="1953:13000"
        {...props}
      >
        <span data-state={state} className={thumbVariants({ size })} />
      </button>
    );

    if (!label && !description) {
      return button;
    }

    return (
      <div className={cn("inline-flex items-start gap-3", disabled && "cursor-not-allowed opacity-60")}>
        {button}
        <div className="flex flex-col gap-0.5 select-none">
          {label && (
            <label
              htmlFor={switchId}
              className={cn(
                "text-sm font-medium leading-5 text-foreground",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-muted-foreground leading-normal">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }
);
Switch.displayName = "Switch";

export { Switch, switchVariants };
