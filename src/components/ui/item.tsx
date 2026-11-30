import * as React from "react";
import { cn } from "../../lib/utils";

export type ItemSize = "default" | "small" | "xsmall";
export type ItemVariant = "default" | "outline" | "muted";
export type ItemInteraction = "none" | "default" | "hover";

export interface ItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  size?: ItemSize;
  variant?: ItemVariant;
  interaction?: ItemInteraction;
  title?: React.ReactNode;
  description?: React.ReactNode;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  disabled?: boolean;
}

export const Item = React.forwardRef<HTMLDivElement, ItemProps>(
  (
    {
      size = "default",
      variant = "default",
      interaction = "default",
      title,
      description,
      leftSlot,
      rightSlot,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isInteractive = interaction !== "none" && !disabled;

    return (
      <div
        ref={ref}
        data-size={size}
        data-variant={variant}
        data-interactive={isInteractive}
        aria-disabled={disabled}
        className={cn(
          "flex items-center rounded-[10px] select-none transition-all duration-150",
          // Sizes
          size === "default" && "min-h-16 px-3 py-2.5 gap-4",
          size === "small" && "min-h-14 px-2.5 py-2 gap-2.5",
          size === "xsmall" && "min-h-12 px-2.5 py-1.5 gap-2",
          // Variants
          variant === "default" && "bg-transparent",
          variant === "outline" && "border border-border bg-card shadow-2xs",
          variant === "muted" && "bg-muted/40",
          // Interactions
          isInteractive && [
            "cursor-pointer active:scale-[0.99]",
            variant === "default" && "hover:bg-muted/50",
            variant === "outline" && "hover:border-border/80 hover:bg-muted/30",
            variant === "muted" && "hover:bg-muted/70",
          ],
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {children ? (
          children
        ) : (
          <>
            {leftSlot && (
              <div className="flex shrink-0 items-center justify-center">
                {leftSlot}
              </div>
            )}
            <div className="flex flex-col gap-0.5 min-w-0 flex-1 justify-center">
              {title && (
                <span
                  className={cn(
                    "truncate font-medium text-foreground",
                    size === "default" && "text-sm leading-5",
                    size === "small" && "text-xs leading-4",
                    size === "xsmall" && "text-[11px] leading-3.5"
                  )}
                >
                  {title}
                </span>
              )}
              {description && (
                <span
                  className={cn(
                    "truncate text-muted-foreground",
                    size === "default" && "text-xs leading-4",
                    size === "small" && "text-[11px] leading-3.5",
                    size === "xsmall" && "text-[10px] leading-3"
                  )}
                >
                  {description}
                </span>
              )}
            </div>
            {rightSlot && (
              <div className="flex shrink-0 items-center justify-center ml-auto">
                {rightSlot}
              </div>
            )}
          </>
        )}
      </div>
    );
  }
);
Item.displayName = "Item";

export const ItemTitle = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-sm font-medium leading-5 text-foreground", className)}
    {...props}
  />
));
ItemTitle.displayName = "ItemTitle";

export const ItemDescription = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-xs leading-4 text-muted-foreground", className)}
    {...props}
  />
));
ItemDescription.displayName = "ItemDescription";
