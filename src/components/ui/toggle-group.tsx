import * as React from "react";
import { cn } from "../../lib/utils";
import { toggleVariants, type ToggleProps } from "./toggle";

/**
 * ToggleGroup / ToggleGroupItem — P.V UI Kit Toggle Group (Node 1999:10837 & 1999:11751, Page 1999:10681).
 *
 * P.V UI Kit 스펙:
 * - 연결형 토글 그룹 (세그먼트 / 툴바 버튼 그룹)
 * - Outline / Ghost 변형 및 Horizontal / Vertical 방향 지원
 * - type="single" (라디오식 단일 선택) 또는 type="multiple" (체크박스식 다중 선택)
 * - 인접 테두리 연결 (-ml-px / -mt-px) 및 rounded-[8px]
 */
type Orientation = "horizontal" | "vertical";

interface ToggleGroupContextValue {
  value: string[];
  toggle: (itemValue: string) => void;
  variant: ToggleProps["variant"];
  size: ToggleProps["size"];
  orientation: Orientation;
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

type ToggleGroupBaseProps = {
  variant?: ToggleProps["variant"];
  size?: ToggleProps["size"];
  orientation?: Orientation;
  className?: string;
  children?: React.ReactNode;
};

export type ToggleGroupProps = ToggleGroupBaseProps &
  (
    | {
        type: "single";
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
      }
    | {
        type: "multiple";
        value?: string[];
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => {
    const {
      type = "single",
      variant = "outline",
      size = "default",
      orientation = "horizontal",
      className,
      children,
    } = props;

    const isControlled = props.value !== undefined;
    const [internal, setInternal] = React.useState<string[]>(() => {
      if (props.defaultValue == null) return [];
      return Array.isArray(props.defaultValue)
        ? props.defaultValue
        : [props.defaultValue];
    });

    const value = isControlled
      ? Array.isArray(props.value)
        ? props.value
        : props.value
          ? [props.value]
          : []
      : internal;

    const toggle = (itemValue: string) => {
      let next: string[];
      if (type === "single") {
        next = value[0] === itemValue ? [] : [itemValue];
        if (!isControlled) setInternal(next);
        (props.onValueChange as ((v: string) => void) | undefined)?.(
          next[0] ?? ""
        );
      } else {
        next = value.includes(itemValue)
          ? value.filter((v) => v !== itemValue)
          : [...value, itemValue];
        if (!isControlled) setInternal(next);
        (props.onValueChange as ((v: string[]) => void) | undefined)?.(next);
      }
    };

    return (
      <ToggleGroupContext.Provider
        value={{ value, toggle, variant, size, orientation }}
      >
        <div
          ref={ref}
          role="group"
          data-node-id="1999:10837"
          className={cn(
            "inline-flex w-fit overflow-hidden rounded-[8px]",
            orientation === "vertical"
              ? "flex-col [&>*:not(:first-child)]:-mt-px"
              : "flex-row [&>*:not(:first-child)]:-ml-px",
            className
          )}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    );
  }
);
ToggleGroup.displayName = "ToggleGroup";

export interface ToggleGroupItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "value"> {
  value: string;
  iconOnly?: ToggleProps["iconOnly"];
}

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, iconOnly, className, onClick, ...props }, ref) => {
    const ctx = React.useContext(ToggleGroupContext);
    if (!ctx) throw new Error("ToggleGroupItem must be used within ToggleGroup");
    const isOn = ctx.value.includes(value);

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isOn}
        data-state={isOn ? "on" : "off"}
        className={cn(
          toggleVariants({ variant: ctx.variant, size: ctx.size, iconOnly }),
          "!rounded-none focus-visible:z-10",
          className
        )}
        onClick={(e) => {
          ctx.toggle(value);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
ToggleGroupItem.displayName = "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };
