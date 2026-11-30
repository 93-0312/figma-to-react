import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CloseIcon } from "./icons";

/**
 * Empty — P.V UI Kit Empty 컴포넌트 (Page 1999:15542, Node 1999:15672).
 * 빈 상태(empty state) 플레이스홀더.
 *
 * 4종 Variant:
 *  - Default: 배경/테두리 없음, 투명
 *  - Outline: rounded-[14px] border border-border bg-card
 *  - Background: rounded-[14px] bg-secondary/50
 *  - Dashed: rounded-[14px] border border-dashed border-border bg-card
 */

const emptyVariants = cva(
  "flex flex-col items-center justify-center gap-6 p-8 text-center sm:p-12 transition-colors",
  {
    variants: {
      variant: {
        default: "",
        outline: "rounded-[14px] border border-border bg-card shadow-sm",
        background: "rounded-[14px] bg-secondary/50",
        dashed: "rounded-[14px] border border-dashed border-border bg-card",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface EmptyProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof emptyVariants> {
  /** 상단 미디어/아이콘 (기본 CloseIcon) */
  icon?: React.ReactNode;
  /** 제목 */
  title?: React.ReactNode;
  /** 설명 문구 */
  description?: React.ReactNode;
  /** 설명 표시 여부 */
  showDescription?: boolean;
  /** 액션 버튼 행 표시 여부 */
  showButtons?: boolean;
}

const Empty = React.forwardRef<HTMLDivElement, EmptyProps>(
  (
    {
      className,
      variant,
      icon,
      title,
      description,
      showDescription = true,
      showButtons = true,
      children,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(emptyVariants({ variant }), className)}
      data-node-id="1999:15672"
      {...props}
    >
      {/* Media Slot */}
      {icon !== null && (
        <div className="flex size-12 items-center justify-center rounded-full bg-secondary/80 text-foreground [&_svg]:size-6">
          {icon ?? <CloseIcon className="size-6 text-muted-foreground" />}
        </div>
      )}

      {/* Text Header */}
      <div className="flex flex-col items-center gap-1.5 self-stretch">
        {title != null ? (
          <div className="text-lg font-semibold tracking-[-0.01em] text-foreground">
            {title}
          </div>
        ) : null}
        {showDescription && description != null ? (
          <div className="text-sm text-muted-foreground max-w-sm">
            {description}
          </div>
        ) : null}
      </div>

      {/* Actions */}
      {showButtons && children != null ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {children}
        </div>
      ) : null}
    </div>
  )
);
Empty.displayName = "Empty";

export { Empty, emptyVariants };
