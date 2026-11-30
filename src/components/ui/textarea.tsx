import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Textarea — P.V UI Kit Textarea (Node 1953:11724, Page 1953:9038).
 * 
 * P.V UI Kit 스펙:
 * - 10px 코너 라운딩 (rounded-[10px])
 * - 7종 상태: Empty / Placeholder / Value / Focus / Error / Error Focus / Disabled
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 포커스 링 애니메이션
 * - 3종 크기 (sm: 64px, md: 76px 기본, lg: 104px) 및 resize 제어
 */
const textareaVariants = cva(
  "flex w-full rounded-[10px] border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-xs outline-none " +
    "transition-[border-color,box-shadow,color,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "placeholder:text-muted-foreground " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-secondary/40",
  {
    variants: {
      inputSize: {
        sm: "min-h-[64px] text-xs py-2 px-3",
        md: "min-h-[76px] text-sm",
        lg: "min-h-[104px] text-base py-3 px-4",
      },
      error: {
        true: "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20",
        false:
          "border-input hover:border-neutral-400 dark:hover:border-neutral-600 focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/20",
      },
      resizable: {
        true: "resize-y",
        false: "resize-none",
      },
    },
    defaultVariants: {
      inputSize: "md",
      error: false,
      resizable: true,
    },
  }
);

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof textareaVariants> {
  /** 에러 상태 */
  error?: boolean;
  /** 레거시 호환용 에러 속성 */
  invalid?: boolean;
  /** 크기 */
  size?: "sm" | "md" | "lg";
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, inputSize, size, error, invalid, resizable, ...props }, ref) => {
    const isError = Boolean(error ?? invalid);
    const resolvedSize = size ?? inputSize ?? "md";

    return (
      <textarea
        ref={ref}
        data-node-id="1953:11724"
        className={cn(
          textareaVariants({ inputSize: resolvedSize, error: isError, resizable }),
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
