import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * CompactPagination — P.V UI Kit Compact Pagination & Carousel Dot Indicator (Node 1953:17986, Page 1953:9022).
 *
 * P.V UI Kit 스펙 & SEED Design 인터랙션:
 * - 점(dot) 방식 페이지 인디케이터 (캐러셀, 온보딩, 모바일 뷰)
 * - 윈도우 슬롯(5개) 및 양 끝 축소 점(size-1.5) 트랜지션
 * - ambient 모드(유리 블러 backdrop-blur-2xl bg-background/80)
 * - timeBased 모드(20×8 진행률 트랙)
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 트랜지션
 */
export interface CompactPaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** 전체 페이지(점) 수 */
  count: number;
  /** 현재 페이지(1-base, 제어) */
  page?: number;
  /** 비제어 초기 페이지 */
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** 유리(blur) 배경 알약 */
  ambient?: boolean;
  /** 선택 점을 진행률 트랙으로 표시 */
  timeBased?: boolean;
  /** timeBased 트랙 진행률 0~1 (기본 0.6) */
  progress?: number;
}

const CompactPagination = React.forwardRef<HTMLElement, CompactPaginationProps>(
  (
    {
      count,
      page,
      defaultPage = 1,
      onPageChange,
      ambient = false,
      timeBased = false,
      progress = 0.6,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = page !== undefined;
    const [internal, setInternal] = React.useState(defaultPage);
    const current = Math.min(Math.max(isControlled ? page : internal, 1), count);

    const go = (p: number) => {
      if (!isControlled) setInternal(p);
      onPageChange?.(p);
    };

    // windowing: 최대 5개 슬롯, 창 밖 페이지가 남은 가장자리는 작은 점
    const windowSize = 5;
    const start =
      count <= windowSize ? 1 : Math.min(Math.max(current - 2, 1), count - (windowSize - 1));
    const visible = Array.from(
      { length: Math.min(windowSize, count) },
      (_, i) => start + i
    );
    const hasMoreLeft = start > 1;
    const hasMoreRight = start + visible.length - 1 < count;

    const dotColor = ambient ? "bg-foreground" : "bg-primary";
    const dimmed = ambient ? "opacity-[0.24]" : "opacity-[0.12]";

    return (
      <nav
        ref={ref}
        aria-label="페이지 인디케이터"
        data-node-id="1953:17986"
        className={cn(
          "inline-flex h-6 items-center gap-2 rounded-full p-2 transition-colors",
          ambient && "bg-background/80 backdrop-blur-2xl shadow-xs",
          className
        )}
        {...props}
      >
        {visible.map((p, i) => {
          const isSelected = p === current;
          const isSmall =
            (i === 0 && hasMoreLeft) || (i === visible.length - 1 && hasMoreRight);

          if (isSelected && timeBased) {
            return (
              <span
                key={p}
                aria-current="page"
                aria-label={`${p} 페이지`}
                role="img"
                className="relative h-2 w-5 shrink-0"
              >
                <span className={cn("absolute inset-0 rounded-full", dotColor, dimmed)} />
                <span
                  className={cn("absolute inset-y-0 left-0 rounded-full transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]", dotColor)}
                  style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }}
                />
              </span>
            );
          }

          return (
            <button
              key={p}
              type="button"
              aria-label={`${p} 페이지`}
              aria-current={isSelected ? "page" : undefined}
              onClick={() => go(p)}
              className="inline-flex size-2 shrink-0 items-center justify-center rounded-full outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-1 active:scale-90"
            >
              <span
                className={cn(
                  "rounded-full transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                  dotColor,
                  isSmall ? "size-1.5" : "size-2",
                  !isSelected && dimmed
                )}
              />
            </button>
          );
        })}
      </nav>
    );
  }
);
CompactPagination.displayName = "CompactPagination";

export { CompactPagination };
