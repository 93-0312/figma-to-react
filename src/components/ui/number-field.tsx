import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { MinusIcon, PlusIcon } from "./icons";

/**
 * NumberField — P.V UI Kit Number Input (Page 1953:9018 "Input & Input Group •").
 *
 * P.V UI Kit 스펙 & SEED Design 인터랙션:
 * - 4종 규격: xs (h-6, 24px) / sm (h-7, 28px) / default (h-8, 32px) / lg (h-9, 36px)
 * - 10px 라운딩 (rounded-[10px]), SEED 150ms cubic-bezier(0.2, 0, 0, 1) 포커스 링
 * - 좌(-) / 우(+) 스텝퍼 버튼 (active:scale-[0.92] 햅틱 피드백)
 * - 가운데 정렬 숫자 입력, min/max/step/clamp, 자유 타이핑 버퍼
 * - WAI-ARIA role="spinbutton" 완벽 준수
 */
const numberFieldVariants = cva(
  "relative flex items-center rounded-[10px] border border-border bg-background text-foreground shadow-xs " +
    "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 " +
    "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
  {
    variants: {
      size: {
        xs: "h-6 text-xs",
        sm: "h-7 text-xs",
        default: "h-8 text-sm",
        lg: "h-9 text-base",
      },
    },
    defaultVariants: { size: "default" },
  }
);

function Stepper({
  dir,
  size,
  ...props
}: {
  dir: "dec" | "inc";
  size?: "xs" | "sm" | "default" | "lg" | null;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const iconSize = size === "xs" || size === "sm" ? 12 : 14;
  return (
    <button
      type="button"
      tabIndex={-1}
      className={cn(
        "inline-flex h-full shrink-0 items-center justify-center text-muted-foreground transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        "hover:bg-secondary/80 hover:text-foreground active:scale-[0.92]",
        "disabled:pointer-events-none disabled:opacity-30",
        size === "xs" ? "w-6" : size === "sm" ? "w-7" : "w-8"
      )}
      {...props}
    >
      {dir === "dec" ? (
        <MinusIcon size={iconSize} />
      ) : (
        <PlusIcon size={iconSize} />
      )}
    </button>
  );
}

export interface NumberFieldProps
  extends Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      "size" | "value" | "defaultValue" | "onChange"
    >,
    VariantProps<typeof numberFieldVariants> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

const NumberField = React.forwardRef<HTMLInputElement, NumberFieldProps>(
  (
    {
      className,
      size = "default",
      value,
      defaultValue = 0,
      onValueChange,
      min,
      max,
      step = 1,
      disabled,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const val = isControlled ? value : internal;

    // 타이핑 중 자유 입력 버퍼 — null 이면 확정값(val)을 표시
    const [draft, setDraft] = React.useState<string | null>(null);
    const clamp = (n: number) =>
      Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
    const set = (n: number) => {
      const c = clamp(n);
      if (!isControlled) setInternal(c);
      onValueChange?.(c);
    };

    // 현재 유효값: draft 가 파싱 가능하면 clamp 값, 아니면 확정값
    const effective = () => {
      if (draft !== null && draft.trim() !== "") {
        const n = Number(draft);
        if (!Number.isNaN(n)) return clamp(n);
      }
      return val;
    };

    const commit = () => {
      if (draft === null) return;
      const n = Number(draft);
      if (draft.trim() !== "" && !Number.isNaN(n)) set(n);
      setDraft(null);
    };

    const stepBy = (delta: number) => {
      setDraft(null);
      set(effective() + delta);
    };

    return (
      <div
        className={cn(numberFieldVariants({ size }), className)}
        data-node-id="1953:18886"
      >
        <Stepper
          dir="dec"
          size={size}
          disabled={disabled || (min != null && effective() <= min)}
          onClick={() => stepBy(-step)}
          aria-label="감소"
        />
        <input
          ref={ref}
          type="text"
          inputMode="numeric"
          role="spinbutton"
          aria-valuenow={effective()}
          aria-valuemin={min}
          aria-valuemax={max}
          disabled={disabled}
          value={draft ?? String(val)}
          onChange={(e) => {
            const raw = e.target.value;
            if (/^-?\d*\.?\d*$/.test(raw)) setDraft(raw);
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit();
            else if (e.key === "ArrowUp") {
              e.preventDefault();
              stepBy(step);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              stepBy(-step);
            }
          }}
          className="min-w-0 flex-1 bg-transparent text-center font-medium text-foreground outline-none placeholder:text-muted-foreground"
          {...props}
        />
        <Stepper
          dir="inc"
          size={size}
          disabled={disabled || (max != null && effective() >= max)}
          onClick={() => stepBy(step)}
          aria-label="증가"
        />
      </div>
    );
  }
);
NumberField.displayName = "NumberField";

export { NumberField, numberFieldVariants };
