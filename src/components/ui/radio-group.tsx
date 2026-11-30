import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * RadioGroup / RadioGroupItem — P.V UI Kit Radio (Node 1953:15087) & Rich Radio Container (Node 1953:15215).
 *
 * SEED Design 인터랙션:
 * - 중심 도트 스프링 스케일 애니메이션 (scale-0 → scale-100, 150ms cubic-bezier(0.2, 0, 0, 1))
 * - 액티브 햅틱 피드백 (active:scale-[0.92])
 * - P.V UI Kit 규격: 16×16px 원형, 6px 도트, primary(#1e3a8a/#3b82f6) 테두리 및 배경
 * - Rich Radio Container: cardStyle 옵션 시 카드형 선택 박스 및 하이라이트 배경
 * - 완전한 웹 접근성 (WAI-ARIA radiogroup/radio 역할, 키보드 탐색 및 포커스 링)
 */
interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  name: string;
  disabled?: boolean;
}
const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

let radioGroupId = 0;

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 선택된 값 (제어) */
  value?: string;
  /** 초기 선택값 (비제어) */
  defaultValue?: string;
  /** 값 변경 핸들러 */
  onValueChange?: (value: string) => void;
  /** 그룹 name (생략 시 자동 생성) */
  name?: string;
  /** 전체 비활성화 */
  disabled?: boolean;
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, value, defaultValue, onValueChange, name, disabled, children, ...props }, ref) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const current = isControlled ? value : internal;
    const autoName = React.useMemo(() => name ?? `radio-group-${++radioGroupId}`, [name]);

    return (
      <RadioGroupContext.Provider
        value={{
          value: current,
          name: autoName,
          disabled,
          onValueChange: (v) => {
            if (!isControlled) setInternal(v);
            onValueChange?.(v);
          },
        }}
      >
        <div
          ref={ref}
          role="radiogroup"
          data-node-id="1953:15087"
          className={cn("flex flex-col gap-2.5", className)}
          {...props}
        >
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "title"> {
  value: string;
  /** 항목 제목/라벨 */
  title?: React.ReactNode;
  /** 보조 설명 */
  description?: React.ReactNode;
  /** 우측 또는 라벨 옆 뱃지 */
  badge?: React.ReactNode;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** Rich Radio 카드 스타일 */
  cardStyle?: boolean;
}

const RadioGroupItem = React.forwardRef<HTMLLabelElement, RadioGroupItemProps>(
  (
    {
      className,
      value,
      title,
      description,
      badge,
      disabled,
      error,
      cardStyle,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(RadioGroupContext);
    if (!ctx) throw new Error("RadioGroupItem must be used within RadioGroup");

    const isDisabled = disabled || ctx.disabled;
    const checked = ctx.value === value;

    return (
      <label
        ref={ref}
        className={cn(
          "group relative flex items-start gap-3 select-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          cardStyle
            ? cn(
                "rounded-lg border p-4",
                checked
                  ? "border-primary bg-primary/[0.03] dark:bg-primary/[0.06] shadow-sm"
                  : "border-border hover:border-neutral-400 dark:hover:border-neutral-600 bg-background"
              )
            : "py-1",
          isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
        {...props}
      >
        <input
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={isDisabled}
          onChange={() => ctx.onValueChange?.(value)}
          className="peer sr-only"
        />

        {/* 라디오 원형 인디케이터 (16×16, 6px 도트) */}
        <span
          aria-hidden
          className={cn(
            "relative mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border shadow-xs",
            "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] will-change-transform",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/20 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
            !isDisabled && "group-active:scale-[0.92]",
            error
              ? "border-destructive ring-destructive/20"
              : checked
              ? "border-primary bg-primary text-primary-foreground"
              : "border-neutral-300 dark:border-neutral-700 bg-background group-hover:border-neutral-400 dark:group-hover:border-neutral-500"
          )}
        >
          {/* 스프링 스케일 도트 */}
          <span
            className={cn(
              "size-1.5 rounded-full bg-white dark:bg-neutral-900 transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              checked ? "scale-100" : "scale-0"
            )}
          />
        </span>

        {/* 본문 텍스트 및 슬롯 */}
        {(title != null || description != null || badge != null || children != null) && (
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="flex items-center justify-between gap-2">
              {title != null && (
                <span className="text-sm font-medium leading-5 text-foreground">
                  {title}
                </span>
              )}
              {badge && <span className="shrink-0">{badge}</span>}
            </span>
            {children}
            {description != null && (
              <span className="text-xs leading-normal text-muted-foreground">
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  }
);
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
