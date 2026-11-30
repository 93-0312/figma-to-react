import * as React from "react";
import { cn } from "../../lib/utils";
import {
  FileTextIcon,
  DownloadIcon,
  CloseIcon,
  SpinnerIcon,
  AlertCircleIcon,
} from "./icons";

export type AttachmentOrientation = "horizontal" | "vertical";
export type AttachmentSize = "default" | "small" | "xsmall";
export type AttachmentState = "default" | "idle" | "error" | "send";
export type AttachmentMediaType = "icon" | "image" | "destructive";

export interface AttachmentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: AttachmentOrientation;
  size?: AttachmentSize;
  state?: AttachmentState;
  title?: string;
  description?: string;
  src?: string;
  mediaType?: AttachmentMediaType;
  mediaIcon?: React.ReactNode;
  showMedia?: boolean;
  showDescription?: boolean;
  showActions?: boolean;
  progress?: number;
  onDownload?: () => void;
  onRemove?: () => void;
  actions?: React.ReactNode;
}

export const AttachmentCard = React.forwardRef<HTMLDivElement, AttachmentCardProps>(
  (
    {
      orientation = "horizontal",
      size = "default",
      state = "default",
      title = "Attachment title",
      description = "Description · 5.4 MB",
      src,
      mediaType = src ? "image" : "icon",
      mediaIcon,
      showMedia = true,
      showDescription = true,
      showActions = true,
      progress,
      onDownload,
      onRemove,
      actions,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // If children provided, render container with children
    if (children) {
      return (
        <div
          ref={ref}
          data-state={state}
          data-orientation={orientation}
          className={cn(
            "group relative rounded-[14px] border border-border bg-card p-2 transition-all duration-150",
            state === "error" && "border-destructive/60 bg-destructive/5 text-destructive",
            state === "idle" && "opacity-80 bg-muted/30 border-dashed",
            state === "send" && "border-primary/40 bg-primary/5",
            orientation === "horizontal"
              ? "flex flex-row items-center gap-2"
              : "flex flex-col gap-2 w-[120px]",
            className
          )}
          {...props}
        >
          {children}
        </div>
      );
    }

    const isHorizontal = orientation === "horizontal";

    return (
      <div
        ref={ref}
        data-state={state}
        data-orientation={orientation}
        className={cn(
          "group relative rounded-[14px] border border-border bg-card p-2 text-card-foreground transition-all duration-150 hover:border-border/80 hover:shadow-xs",
          state === "error" && "border-destructive/60 bg-destructive/5 text-destructive hover:border-destructive",
          state === "idle" && "opacity-75 bg-muted/30 border-dashed",
          state === "send" && "border-primary/40 bg-primary/5",
          isHorizontal
            ? cn(
                "flex flex-row items-center gap-2",
                size === "default" && "min-w-[280px] max-w-sm",
                size === "small" && "min-w-[240px] max-w-xs",
                size === "xsmall" && "min-w-[200px] max-w-xs p-1.5"
              )
            : cn(
                "flex flex-col gap-2",
                size === "default" && "w-[124px]",
                size === "small" && "w-[104px]",
                size === "xsmall" && "w-[88px]"
              ),
          className
        )}
        {...props}
      >
        {/* Media Thumbnail */}
        {showMedia && (
          <AttachmentMedia
            type={mediaType}
            size={size}
            variant={orientation}
            src={src}
            icon={mediaIcon}
            className="shrink-0"
          >
            {/* If vertical, actions can overlay on top-right of media */}
            {!isHorizontal && showActions && (actions || onDownload || onRemove) && (
              <div className="absolute right-1 top-1 flex items-center gap-0.5 opacity-90 transition-opacity group-hover:opacity-100">
                {actions ? (
                  actions
                ) : (
                  <>
                    {onDownload && (
                      <AttachmentAction
                        icon={<DownloadIcon size={12} />}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDownload();
                        }}
                        aria-label="Download"
                      />
                    )}
                    {onRemove && (
                      <AttachmentAction
                        icon={<CloseIcon size={12} />}
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove();
                        }}
                        aria-label="Remove"
                      />
                    )}
                  </>
                )}
              </div>
            )}
          </AttachmentMedia>
        )}

        {/* Text Content */}
        <div className="flex flex-col gap-0.5 min-w-0 flex-1 justify-center">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "truncate font-semibold text-foreground",
                size === "default" && "text-sm leading-5",
                size === "small" && "text-xs leading-4",
                size === "xsmall" && "text-[11px] leading-3.5",
                state === "error" && "text-destructive"
              )}
            >
              {title}
            </span>
            {state === "error" && (
              <AlertCircleIcon size={14} className="shrink-0 text-destructive" />
            )}
            {state === "send" && (
              <SpinnerIcon size={12} className="shrink-0 animate-spin text-primary" />
            )}
          </div>

          {showDescription && (
            <span
              className={cn(
                "truncate text-muted-foreground",
                size === "default" && "text-xs leading-4",
                size === "small" && "text-[11px] leading-3.5",
                size === "xsmall" && "text-[10px] leading-3"
              )}
            >
              {state === "send" && typeof progress === "number"
                ? `Uploading ${progress}%`
                : description}
            </span>
          )}

          {/* Progress bar in send state */}
          {state === "send" && typeof progress === "number" && (
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all duration-200"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          )}
        </div>

        {/* Actions for Horizontal */}
        {isHorizontal && showActions && (actions || onDownload || onRemove) && (
          <div className="flex items-center gap-1 shrink-0 ml-auto">
            {actions ? (
              actions
            ) : (
              <>
                {onDownload && (
                  <AttachmentAction
                    icon={<DownloadIcon size={12} />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDownload();
                    }}
                    aria-label="Download"
                  />
                )}
                {onRemove && (
                  <AttachmentAction
                    icon={<CloseIcon size={12} />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove();
                    }}
                    aria-label="Remove"
                  />
                )}
              </>
            )}
          </div>
        )}
      </div>
    );
  }
);
AttachmentCard.displayName = "AttachmentCard";

export interface AttachmentMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: AttachmentMediaType;
  size?: AttachmentSize;
  variant?: AttachmentOrientation;
  src?: string;
  icon?: React.ReactNode;
}

export const AttachmentMedia = React.forwardRef<HTMLDivElement, AttachmentMediaProps>(
  (
    {
      type = "icon",
      size = "default",
      variant = "horizontal",
      src,
      icon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isVertical = variant === "vertical";

    const sizeClasses = isVertical
      ? cn(
          "w-full aspect-square",
          size === "default" && "h-[102px]",
          size === "small" && "h-[86px]",
          size === "xsmall" && "h-[72px]"
        )
      : cn(
          size === "default" && "w-10 h-10",
          size === "small" && "w-8 h-8",
          size === "xsmall" && "w-6 h-6"
        );

    return (
      <div
        ref={ref}
        data-type={type}
        data-variant={variant}
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-[10px] bg-muted/60 transition-colors select-none",
          type === "destructive" && "bg-destructive/10 text-destructive",
          sizeClasses,
          className
        )}
        {...props}
      >
        {src || type === "image" ? (
          <img
            src={src || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80"}
            alt="attachment preview"
            className="h-full w-full object-cover"
          />
        ) : (
          icon || (
            <FileTextIcon
              size={isVertical ? 24 : size === "xsmall" ? 12 : 16}
              className={cn(
                "text-muted-foreground",
                type === "destructive" && "text-destructive"
              )}
            />
          )
        )}
        {children}
      </div>
    );
  }
);
AttachmentMedia.displayName = "AttachmentMedia";

export interface AttachmentActionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
}

export const AttachmentAction = React.forwardRef<
  HTMLButtonElement,
  AttachmentActionProps
>(({ icon, className, children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        "inline-flex h-[22px] w-[22px] items-center justify-center rounded-[8px] bg-background/90 text-foreground/80 shadow-2xs backdrop-blur-xs transition-all duration-150 hover:bg-background hover:text-foreground active:scale-[0.92] disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {icon || children}
    </button>
  );
});
AttachmentAction.displayName = "AttachmentAction";

export const AttachmentActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center gap-1", className)}
    {...props}
  />
));
AttachmentActions.displayName = "AttachmentActions";

export const AttachmentContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col gap-0.5 min-w-0 flex-1 justify-center", className)}
    {...props}
  />
));
AttachmentContent.displayName = "AttachmentContent";

export const AttachmentTitle = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-sm font-semibold leading-5 text-foreground", className)}
    {...props}
  />
));
AttachmentTitle.displayName = "AttachmentTitle";

export const AttachmentDescription = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("truncate text-xs leading-4 text-muted-foreground", className)}
    {...props}
  />
));
AttachmentDescription.displayName = "AttachmentDescription";
