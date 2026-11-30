import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Slider — P.V UI Kit Slider (Page 1953:9032, Node 1953:14453).
 * 범위 내에서 값 하나를 고르는 입력 컴포넌트.
 *
 * Figma 구조 매핑:
 *  - 트랙: h-1(4px) rounded-full bg-secondary
 *  - 채움(Value): h-full rounded-full bg-primary
 *  - 썸(Marker): 14×14px rounded-full bg-card border border-border shadow-sm
 *  - SEED 햅틱 인터랙션: 활성화 시 썸 확대(active:scale-110), 150ms cubic-bezier(0.2, 0, 0, 1) 트랜지션
 *  - 라벨 행: 14px Pretendard Medium foreground + muted-foreground 보조 수치
 */
export interface SliderProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "value" | "defaultValue" | "onChange" | "type"
  > {
  /** 제어 값 */
  value?: number;
  /** 비제어 초기 값 */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** 라벨 행 표시 여부 (기본 true) */
  showLabelRow?: boolean;
  /** true 면 라벨 행이 바 위, false 면 아래 (기본 true) */
  labelTop?: boolean;
  /** 좌측 라벨. 기본 "Label" */
  label?: React.ReactNode;
  /** 우측 라벨. 미지정 시 현재 백분율("{pct}%") 표시 */
  valueLabel?: React.ReactNode | ((value: number) => React.ReactNode);
  /** 루트 래퍼 클래스 */
  className?: string;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      className,
      value,
      defaultValue = 0,
      onValueChange,
      min = 0,
      max = 100,
      step = 1,
      showLabelRow = true,
      labelTop = true,
      label = "Label",
      valueLabel,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const val = isControlled ? value : internal;
    const pct = max === min ? 0 : ((val - min) / (max - min)) * 100;

    const secondary =
      typeof valueLabel === "function"
        ? valueLabel(val)
        : valueLabel !== undefined
          ? valueLabel
          : `${Math.round(pct)}%`;

    const labelRow = showLabelRow ? (
      <div className="flex h-5 items-center justify-between">
        <span className="text-sm font-medium leading-5 text-foreground">
          {label}
        </span>
        <span className="text-sm font-medium leading-5 text-muted-foreground">
          {secondary}
        </span>
      </div>
    ) : null;

    return (
      <div
        className={cn(
          "flex w-full flex-col gap-2",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        data-node-id="1953:14453"
      >
        {labelTop && labelRow}
        {/* 트랙 + 채움 + 썸 */}
        <div className="relative flex h-4 w-full items-center">
          <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${pct}%` }}
            />
          </div>
          {/* Handler — Indicator 끝점에 중심 정렬 */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card shadow-sm",
              "transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              "[input:active~&]:scale-110"
            )}
            style={{ left: `${pct}%` }}
          />
          {/* 네이티브 range — 투명하게 겹쳐 키보드/터치/스크린리더 제공 */}
          <input
            ref={ref}
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={val}
            disabled={disabled}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!isControlled) setInternal(n);
              onValueChange?.(n);
            }}
            className={cn(
              "absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0 outline-none",
              "disabled:cursor-not-allowed"
            )}
            {...props}
          />
          {/* 포커스 링 */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 hidden size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-ring ring-offset-2 ring-offset-background [input:focus-visible~&]:block"
            style={{ left: `${pct}%` }}
          />
        </div>
        {!labelTop && labelRow}
      </div>
    );
  }
);
Slider.displayName = "Slider";

export { Slider };
