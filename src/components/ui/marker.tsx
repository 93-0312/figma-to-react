import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronRightIcon, SpinnerIcon, InfoIcon } from "./icons";

export type MarkerVariant = "horizontal" | "button" | "spinner" | "link" | "vertical";
export type MarkerState = "default" | "hover" | "focus";

export interface MarkerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: MarkerVariant;
  state?: MarkerState;
  icon?: React.ReactNode;
  showIcon?: boolean;
  text?: React.ReactNode;
  rightSlot?: React.ReactNode;
  href?: string;
  disabled?: boolean;
}

export const Marker = React.forwardRef<HTMLDivElement, MarkerProps>(
  (
    {
      variant = "horizontal",
      state = "default",
      icon,
      showIcon = true,
      text = "Marker text",
      rightSlot,
      href,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isInteractive = variant === "button" || variant === "link" || Boolean(href);

    const defaultIcon = icon || <InfoIcon size={16} className="text-muted-foreground" />;

    const content = children ? (
      children
    ) : (
      <>
        <div className="flex items-center gap-2 min-w-0">
          {showIcon && <div className="shrink-0">{defaultIcon}</div>}
          <span className="truncate text-sm text-muted-foreground transition-colors group-hover:text-foreground">
            {text}
          </span>
        </div>

        {rightSlot ? (
          <div className="shrink-0 ml-auto">{rightSlot}</div>
        ) : variant === "button" ? (
          <ChevronRightIcon
            size={16}
            className="shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
          />
        ) : variant === "spinner" ? (
          <SpinnerIcon size={16} className="shrink-0 animate-spin text-primary" />
        ) : null}
      </>
    );

    return (
      <div
        ref={ref}
        data-variant={variant}
        data-state={state}
        className={cn(
          "group flex items-center justify-between gap-2 py-0.5 text-sm select-none transition-colors",
          variant === "vertical" && "flex-col items-start gap-1",
          isInteractive && "cursor-pointer hover:text-foreground",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {content}
      </div>
    );
  }
);
Marker.displayName = "Marker";
