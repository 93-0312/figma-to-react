import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

/**
 * Pagination — P.V UI Kit Pagination (Node 1953:17986, Page 1953:9022).
 *
 * P.V UI Kit 스펙:
 * - 36×36px 셀 (rounded-[8px]), gap-1.5
 * - 활성 셀: bg-primary + text-primary-foreground (고대비 가독성 확보)
 * - 비활성 셀: hover:bg-secondary + text-foreground, active:scale-95
 * - ChevronLeftIcon, ChevronRightIcon Lucide 아이콘 연동
 * - WAI-ARIA nav, aria-label, aria-current="page" 완전 지원
 */
const paginationItemVariants = cva(
  "inline-flex size-9 shrink-0 select-none items-center justify-center rounded-[8px] text-sm font-medium transition-all outline-none " +
    "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-1 focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      active: {
        true: "bg-primary text-primary-foreground font-semibold shadow-xs",
        false: "border border-border bg-card text-foreground hover:bg-secondary active:scale-95",
      },
    },
    defaultVariants: { active: false },
  }
);

export type PaginationItem = number | "ellipsis";

export function getPaginationItems(
  page: number,
  pageCount: number,
  siblingCount = 1,
  boundaryCount = 1
): PaginationItem[] {
  const range = (from: number, to: number) =>
    Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
  const total = boundaryCount * 2 + siblingCount * 2 + 3;
  if (pageCount <= total) return range(1, pageCount);

  const start = range(1, boundaryCount);
  const end = range(pageCount - boundaryCount + 1, pageCount);
  const siblingStart = Math.max(
    Math.min(page - siblingCount, pageCount - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingEnd = siblingStart + siblingCount * 2;
  const items: PaginationItem[] = [...start];
  items.push(siblingStart > boundaryCount + 2 ? "ellipsis" : boundaryCount + 1);
  items.push(...range(siblingStart, siblingEnd));
  items.push(siblingEnd < pageCount - boundaryCount - 1 ? "ellipsis" : pageCount - boundaryCount);
  items.push(...end);
  return items;
}

export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
}

const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      pageCount,
      page,
      defaultPage = 1,
      onPageChange,
      siblingCount = 1,
      boundaryCount = 1,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = page !== undefined;
    const [internal, setInternal] = React.useState(defaultPage);
    const current = Math.min(Math.max(isControlled ? page : internal, 1), pageCount);

    const go = (p: number) => {
      const next = Math.min(Math.max(p, 1), pageCount);
      if (!isControlled) setInternal(next);
      onPageChange?.(next);
    };

    const items = getPaginationItems(current, pageCount, siblingCount, boundaryCount);

    return (
      <nav
        ref={ref}
        aria-label="페이지네이션"
        data-node-id="1953:17986"
        className={cn("flex items-center justify-center gap-1.5", className)}
        {...props}
      >
        <button
          type="button"
          aria-label="이전 페이지"
          disabled={current <= 1}
          onClick={() => go(current - 1)}
          className={cn(paginationItemVariants({ active: false }), "p-0")}
        >
          <ChevronLeftIcon className="size-4" />
        </button>

        {items.map((item, i) =>
          item === "ellipsis" ? (
            <span
              key={`e-${i}`}
              aria-hidden
              className="inline-flex size-9 items-center justify-center text-muted-foreground select-none"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-current={item === current ? "page" : undefined}
              aria-label={`${item} 페이지`}
              onClick={() => go(item)}
              className={paginationItemVariants({ active: item === current })}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          aria-label="다음 페이지"
          disabled={current >= pageCount}
          onClick={() => go(current + 1)}
          className={cn(paginationItemVariants({ active: false }), "p-0")}
        >
          <ChevronRightIcon className="size-4" />
        </button>
      </nav>
    );
  }
);
Pagination.displayName = "Pagination";

export { Pagination, paginationItemVariants };
