import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Fieldset — P.V UI Kit Field & Form Grouping (Node 1953:20650, Page 1953:9016).
 *
 * P.V UI Kit 스펙:
 * - 네이티브 <fieldset> + <legend> 시맨틱 및 16px 표준 수직 간격
 * - 16px Pretendard 세미볼드 타이틀 및 자식 폼 필드 slot 레이아웃
 */
const Fieldset = React.forwardRef<
  HTMLFieldSetElement,
  React.FieldsetHTMLAttributes<HTMLFieldSetElement>
>(({ className, ...props }, ref) => (
  <fieldset
    ref={ref}
    data-node-id="1953:20650"
    className={cn("m-0 w-full min-w-0 space-y-4 border-0 p-0", className)}
    {...props}
  />
));
Fieldset.displayName = "Fieldset";

const FieldsetLegend = React.forwardRef<
  HTMLLegendElement,
  React.HTMLAttributes<HTMLLegendElement>
>(({ className, ...props }, ref) => (
  <legend
    ref={ref}
    className={cn(
      "p-0 text-base font-semibold leading-6 tracking-tight text-foreground",
      className
    )}
    {...props}
  />
));
FieldsetLegend.displayName = "FieldsetLegend";

export { Fieldset, FieldsetLegend };
