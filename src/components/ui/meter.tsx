import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Meter — P.V UI Kit Progress & Meter (Node 1953:17809, Page 1953:9023).
 *
 * P.V UI Kit 스펙 & SEED Design 인터랙션:
 * - 6px rounded-full 트랙 (bg-secondary) 및 primary/destructive 인디케이터
 * - SEED 300ms cubic-bezier(0.2, 0, 0, 1) 너비 트랜지션
 * - 라벨 행(Title & Percentage) 및 WAI-ARIA role="meter" 완전 준수
 */
export interface MeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 현재 값 (min~max 범위 안). 기본 0~100 */
  value?: number;
  /** 범위 최소 (기본 0) */
  min?: number;
  /** 범위 최대 (기본 100) */
  max?: number;
  /** 좌측 라벨 텍스트 */
  label?: string;
  /** 우측 보조 라벨(예: "50%"). 미지정 시 채움 비율을 % 로 자동 표기 */
  valueLabel?: string;
  /** 라벨 행 표시 여부 */
  showLabels?: boolean;
  /** 우측 보조 라벨 표시 여부 */
  showSecondaryLabel?: boolean;
}

const Meter = React.forwardRef<HTMLDivElement, MeterProps>(
  (
    {
      className,
      value = 50,
      min = 0,
      max = 100,
      label,
      valueLabel,
      showLabels = true,
      showSecondaryLabel = true,
      ...props
    },
    ref
  ) => {
    const span = max - min || 1;
    const pct = Math.min(100, Math.max(0, ((value - min) / span) * 100));
    return (
      <div
        ref={ref}
        role="meter"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label}
        className={cn("flex w-full flex-col gap-1.5", className)}
        data-node-id="1953:17809"
        {...props}
      >
        {showLabels ? (
          <div className="flex items-center justify-between">
            {label != null ? (
              <span className="text-xs font-medium text-foreground">{label}</span>
            ) : null}
            {showSecondaryLabel ? (
              <span className="text-xs font-semibold text-muted-foreground">
                {valueLabel ?? `${Math.round(pct)}%`}
              </span>
            ) : null}
          </div>
        ) : null}
        <div
          className="relative h-1.5 w-full overflow-hidden rounded-full bg-secondary"
          data-node-id="1953:17809"
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }
);
Meter.displayName = "Meter";

export { Meter };
