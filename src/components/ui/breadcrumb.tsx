import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronRightIcon } from "./icons";

/**
 * Breadcrumb — P.V UI Kit Breadcrumb (Node 1953:30848 & 1953:30877, Page 1953:9004).
 *
 * P.V UI Kit 스펙:
 * - 계층형 경로 내비게이션
 * - 구분자: Chevron(ChevronRightIcon) / Slash(/)
 * - 링크 상태: hover 시 text-foreground, 마지막(현재 페이지) text-foreground font-medium + aria-current="page"
 * - 각 항목 아이콘 슬롯(icon) 지원
 */
export interface BreadcrumbItemData {
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItemData[];
  separator?: "chevron" | "slash";
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator = "chevron", ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="breadcrumb"
      data-node-id="1953:30848"
      className={cn("flex items-center", className)}
      {...props}
    >
      <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  {item.icon && <span className="inline-flex shrink-0 [&>svg]:size-3.5">{item.icon}</span>}
                  <span>{item.label}</span>
                </a>
              ) : (
                <span
                  className={cn(
                    "flex items-center gap-1",
                    isLast ? "font-semibold text-foreground" : "text-muted-foreground"
                  )}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.icon && <span className="inline-flex shrink-0 [&>svg]:size-3.5">{item.icon}</span>}
                  <span>{item.label}</span>
                </span>
              )}
              {!isLast &&
                (separator === "slash" ? (
                  <span className="text-muted-foreground/60 select-none" aria-hidden>
                    /
                  </span>
                ) : (
                  <ChevronRightIcon className="size-3 text-muted-foreground/60 select-none shrink-0" />
                ))}
            </li>
          );
        })}
      </ol>
    </nav>
  )
);
Breadcrumb.displayName = "Breadcrumb";

export { Breadcrumb };
