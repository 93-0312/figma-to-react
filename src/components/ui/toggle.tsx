import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Toggle — P.V UI Kit Toggle (Node 1999:10837, Page 1999:10681).
 *
 * P.V UI Kit 스펙:
 * - 2-state 온/오프 토글 버튼
 * - Variant: Ghost (기본) / Outline (테두리형)
 * - Size: sm (32px) / md (36px) / lg (44px)
 * - SEED 150ms cubic-bezier(0.2, 0, 0, 1) 인터랙션 및 햅틱 축소 (active:scale-[0.96])
 * - WAI-ARIA aria-pressed 및 data-state 지원
 */
const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[8px] text-sm font-medium transition-all outline-none select-none " +
    "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-1 focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-40 " +
    "active:scale-[0.96]",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground data-[state=on]:bg-secondary data-[state=on]:text-foreground data-[state=on]:font-semibold",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground data-[state=on]:bg-secondary data-[state=on]:text-foreground data-[state=on]:font-semibold",
        outline:
          "border border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground data-[state=on]:border-primary/50 data-[state=on]:bg-primary/[0.04] data-[state=on]:text-primary dark:data-[state=on]:bg-primary/[0.1] shadow-xs",
      },
      size: {
        xs: "h-[26px] px-2 text-xs",
        sm: "h-8 px-2.5 text-xs",
        default: "h-9 px-3 text-sm",
        md: "h-9 px-3 text-sm",
        lg: "h-11 px-4 text-base",
      },
      iconOnly: {
        true: "px-0",
        false: "",
      },
    },
    compoundVariants: [
      { iconOnly: true, size: "xs", class: "w-[26px]" },
      { iconOnly: true, size: "sm", class: "w-8" },
      { iconOnly: true, size: "default", class: "w-9" },
      { iconOnly: true, size: "md", class: "w-9" },
      { iconOnly: true, size: "lg", class: "w-11" },
    ],
    defaultVariants: { variant: "ghost", size: "default", iconOnly: false },
  }
);

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">,
    VariantProps<typeof toggleVariants> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      className,
      variant,
      size,
      iconOnly,
      pressed,
      defaultPressed = false,
      onPressedChange,
      onClick,
      ...props
    },
    ref
  ) => {
    const isControlled = pressed !== undefined;
    const [internal, setInternal] = React.useState(defaultPressed);
    const isOn = isControlled ? pressed : internal;

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isOn}
        data-state={isOn ? "on" : "off"}
        data-node-id="1999:10837"
        className={cn(toggleVariants({ variant, size, iconOnly }), className)}
        onClick={(e) => {
          if (!isControlled) setInternal((v) => !v);
          onPressedChange?.(!isOn);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };
