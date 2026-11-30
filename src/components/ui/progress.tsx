import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Progress — P.V UI Kit Progress 컴포넌트 (Page 1953:9023, Node 1953:17809).
 * 진행 상태 막대.
 *
 * 구조:
 *  - [LabelRow: Label (14px Pretendard medium) ↔ "X%" (space-between)]
 *  - [ProgressBar: Track (h-1.5 / 6px, rounded-full, bg-secondary) + Indicator (bg-primary)]
 *  - SEED 인터랙션: 300ms cubic-bezier(0.2, 0, 0, 1) 부드러운 폭 변화
 */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 진행률 (min~max 범위). 기본 50 */
  value?: number;
  /** 범위 최소 (기본 0) */
  min?: number;
  /** 범위 최대 (기본 100) */
  max?: number;
  /** 좌측 라벨 텍스트 */
  label?: string;
  /** 우측 보조 라벨(예: "50%"). 미지정 시 진행 비율을 % 로 자동 표기 */
  valueLabel?: string;
  /** 라벨 행 표시 여부 */
  showLabelRow?: boolean;
  /** 우측 보조 라벨 표시 여부 */
  showSecondaryLabel?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value = 50,
      min = 0,
      max = 100,
      label,
      valueLabel,
      showLabelRow = true,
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
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label}
        className={cn("flex w-full flex-col gap-2", className)}
        data-node-id="1953:17809"
        {...props}
      >
        {showLabelRow ? (
          <div className="flex items-center justify-between">
            {label != null ? (
              <span className="text-sm font-medium leading-5 text-foreground">
                {label}
              </span>
            ) : null}
            {showSecondaryLabel ? (
              <span className="text-sm font-medium leading-5 text-muted-foreground">
                {valueLabel ?? `${Math.round(pct)}%`}
              </span>
            ) : null}
          </div>
        ) : null}
        <div
          className="relative h-1.5 w-full overflow-hidden rounded-full bg-secondary"
          data-node-id="1953:17811"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
