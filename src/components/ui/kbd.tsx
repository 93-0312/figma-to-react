import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Kbd — P.V UI Kit Kbd 컴포넌트 (Page 1953:9020, Node 2255:18110).
 * 키보드 단축키 키캡 표시.
 *
 * - Style=Default: bg-secondary (배경 칩), rounded-[6px]
 * - Style=Alt: bg-card + border border-border + shadow-xs (물리 키캡 스타일)
 */
const kbdVariants = cva(
  "inline-flex h-5 min-w-5 select-none items-center justify-center rounded-[6px] text-xs font-medium leading-4 text-muted-foreground transition-colors [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-secondary text-foreground",
        alt: "bg-card border border-border shadow-xs text-foreground",
        outline: "bg-card border border-border shadow-xs text-foreground",
        ghost: "bg-transparent text-muted-foreground",
      },
      isIcon: {
        true: "p-0.5",
        false: "px-1.5 py-0.5",
      },
    },
    defaultVariants: {
      variant: "default",
      isIcon: false,
    },
  }
);

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    Omit<VariantProps<typeof kbdVariants>, "variant"> {
  variant?: "default" | "alt" | "outline" | "ghost";
  /** 구버전 호환용: false 면 ghost */
  background?: boolean;
}

const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, variant, background, isIcon, ...props }, ref) => {
    const resolvedVariant =
      variant ?? (background === false ? "ghost" : "default");

    return (
      <kbd
        ref={ref}
        className={cn(kbdVariants({ variant: resolvedVariant, isIcon }), className)}
        data-node-id="2255:18110"
        {...props}
      />
    );
  }
);
Kbd.displayName = "Kbd";

export { Kbd, kbdVariants };
