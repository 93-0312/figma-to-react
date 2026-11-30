import * as React from "react";
import { cn } from "../../lib/utils";
import { Avatar, type AvatarProps } from "./avatar";

/**
 * AvatarGroup / Avatar Stack — P.V UI Kit Avatar Stack (Node 1953:32217, Page 1953:9002).
 *
 * P.V UI Kit 스펙:
 * - 자식 Avatar 들을 겹쳐서 표시 (-ml-2.5)
 * - 각 아바타별 2px ring 분리선
 * - `max` 개수 초과분 자동 "+N" 카운터 뱃지 요약 표시
 */
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 그룹 공통 아바타 크기 */
  size?: AvatarProps["size"];
  /** 표시할 최대 개수 */
  max?: number;
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, size = "default", max, children, ...props }, ref) => {
    const items = React.Children.toArray(children).filter(
      React.isValidElement
    ) as React.ReactElement<AvatarProps>[];
    const shown = max != null ? items.slice(0, max) : items;
    const rest = max != null ? items.length - shown.length : 0;

    return (
      <div
        ref={ref}
        data-node-id="1953:32217"
        className={cn(
          "flex items-center",
          size === "sm" && "[&>*:not(:first-child)]:-ml-2",
          size === "default" && "[&>*:not(:first-child)]:-ml-2.5",
          size === "lg" && "[&>*:not(:first-child)]:-ml-3",
          className
        )}
        {...props}
      >
        {shown.map((child, i) =>
          React.cloneElement(child, {
            key: child.key ?? i,
            ring: true,
            size: child.props.size ?? size,
          })
        )}
        {rest > 0 && <Avatar size={size} ring fallback={`+${rest}`} />}
      </div>
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";

export { AvatarGroup };
