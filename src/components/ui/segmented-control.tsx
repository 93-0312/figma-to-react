import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * SegmentedControl — P.V UI Kit Tabs Segmented Pill (Node 1953:12386, Page 1953:9037).
 *
 * P.V UI Kit 스펙 & SEED Design 인터랙션:
 * - 컨테이너: rounded-[10px] bg-secondary/80 p-1 text-muted-foreground
 * - 선택된 세그먼트: bg-card text-foreground shadow-xs font-semibold rounded-[8px]
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 트랜지션 및 active:scale-[0.97] 햅틱 인터랙션
 * - WAI-ARIA role="radiogroup" / role="radio" 기반 키보드 탐색 완전 지원
 */
const containerVariants = cva(
  "inline-flex w-full items-center bg-secondary/80 p-1 text-muted-foreground",
  {
    variants: {
      segStyle: {
        rounded: "rounded-full",
        regular: "rounded-[10px]",
        sharp: "rounded-none",
      },
      size: {
        sm: "h-7 p-0.5 text-xs",
        default: "h-9 p-1 text-sm",
        lg: "h-11 p-1.5 text-base",
      },
    },
    defaultVariants: { segStyle: "regular", size: "default" },
  }
);

const segmentVariants = cva(
  "flex w-full items-center justify-center gap-1.5 whitespace-nowrap font-medium select-none outline-none " +
    "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.97] " +
    "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/20 " +
    "peer-disabled:pointer-events-none peer-disabled:opacity-50",
  {
    variants: {
      segStyle: {
        rounded: "rounded-full",
        regular: "rounded-[8px]",
        sharp: "rounded-none",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        default: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-base",
      },
      active: {
        true: "bg-card text-foreground shadow-xs font-semibold",
        false: "text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: { segStyle: "regular", size: "default", active: false },
  }
);

export interface SegmentedOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof containerVariants> {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 라디오 그룹 name (미지정 시 자동 생성) */
  name?: string;
}

const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  (
    {
      className,
      options,
      value,
      defaultValue,
      onValueChange,
      segStyle = "regular",
      size = "default",
      name,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value);
    const current = isControlled ? value : internal;
    const autoName = React.useId();
    const groupName = name ?? autoName;

    const select = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
    };

    return (
      <div
        ref={ref}
        role="radiogroup"
        data-node-id="1953:12386"
        className={cn(containerVariants({ segStyle, size }), className)}
        {...props}
      >
        {options.map((opt) => {
          const active = opt.value === current;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex flex-1",
                opt.disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={opt.value}
                checked={active}
                disabled={opt.disabled}
                onChange={() => select(opt.value)}
                className="peer sr-only"
              />
              <span className={segmentVariants({ segStyle, size, active })}>
                {opt.label}
              </span>
            </label>
          );
        })}
      </div>
    );
  }
);
SegmentedControl.displayName = "SegmentedControl";

export { SegmentedControl, segmentVariants, containerVariants };
