import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { UserIcon } from "./icons";

/**
 * Avatar — P.V UI Kit Avatar (Node 1953:32193 & 1953:32090, Page 1953:9002).
 *
 * P.V UI Kit 스펙:
 * - 3가지 기본 규격: Small (24×24) / Default (32×32) / Large (40×40) 및 확장 규격 지원
 * - 이미지 로드 실패 시 이니셜 또는 공식 UserIcon 폴백
 * - Status Badge: Online / Busy / Offline 상태 뱃지 점 지원 (Node 1953:32090)
 * - Avatar Group 분리용 ring (ring-2 ring-background)
 */
const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-secondary font-medium text-muted-foreground",
  {
    variants: {
      size: {
        xs: "size-6 text-xs",
        sm: "size-6 text-xs",
        default: "size-8 text-sm",
        md: "size-8 text-sm",
        lg: "size-10 text-base",
        xl: "size-12 text-lg",
        "2xl": "size-14 text-xl",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-[10px]",
      },
    },
    defaultVariants: { size: "default", shape: "circle" },
  }
);

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  /** 이미지 로드 실패 시 표시할 이니셜 또는 요소 */
  fallback?: React.ReactNode;
  /** 그룹 겹침 분리용 2px 링 */
  ring?: boolean;
  /** 온라인/오프라인 상태 표시 (Node 1953:32090) */
  status?: "online" | "busy" | "offline";
}

const statusColors = {
  online: "bg-success",
  busy: "bg-destructive",
  offline: "bg-neutral-400 dark:bg-neutral-600",
};

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size = "default", shape = "circle", src, alt, fallback, ring, status, ...props }, ref) => {
    const [errored, setErrored] = React.useState(false);
    const showImage = src && !errored;

    return (
      <div className="relative inline-flex">
        <div
          ref={ref}
          data-node-id="1953:32193"
          className={cn(
            avatarVariants({ size, shape }),
            ring && "ring-2 ring-background",
            className
          )}
          {...props}
        >
          {showImage ? (
            <img
              src={src}
              alt={alt}
              className="size-full object-cover"
              onError={() => setErrored(true)}
            />
          ) : fallback ? (
            <span className="font-semibold leading-none">{fallback}</span>
          ) : (
            <UserIcon className="size-1/2 text-muted-foreground/80" />
          )}
        </div>

        {status && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 right-0 rounded-full ring-2 ring-background",
              statusColors[status],
              size === "xs" || size === "sm" ? "size-1.5" : size === "xl" || size === "2xl" ? "size-3.5" : size === "lg" ? "size-3" : "size-2.5"
            )}
          />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar, avatarVariants };
