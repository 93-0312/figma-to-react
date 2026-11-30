import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const labelVariants = cva(
  "inline-flex items-center text-sm leading-5 transition-colors peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      weight: {
        medium: "font-medium",
        normal: "font-normal",
      },
      state: {
        default: "text-foreground",
        error: "text-destructive",
      },
      layout: {
        block: "w-full",
        inline: "inline-flex",
      },
    },
    defaultVariants: {
      weight: "medium",
      state: "default",
      layout: "inline",
    },
  }
);

/**
 * Label — P.V UI Kit Label (Page 1953:9021, Node 1953:18500).
 *
 * 폼 컨트롤에 연결되는 접근성 라벨.
 * 14px Pretendard (Medium / Normal) + foreground (Default / Error).
 * `htmlFor` 로 컨트롤과 연결한다.
 */
export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, weight, state, layout, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(labelVariants({ weight, state, layout }), className)}
      data-node-id="1953:18500"
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Label, labelVariants };
