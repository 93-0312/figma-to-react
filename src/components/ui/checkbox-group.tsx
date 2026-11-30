import * as React from "react";
import { cn } from "../../lib/utils";
import { Checkbox } from "./checkbox";

/**
 * CheckboxGroup / CheckboxGroupItem — P.V UI Kit Checkbox Group (Page 1953:9009, Node 1953:26531).
 *
 * 다중 선택 그룹. Checkbox를 재사용해 항목(체크박스 + 제목 + 선택적 설명)을 구성한다.
 * 접근성: 컨테이너 role="group", 항목 label과 input 자동 id 바인딩.
 */
interface CheckboxGroupContextValue {
  value: string[];
  toggle: (itemValue: string, next: boolean) => void;
  disabled?: boolean;
}
const CheckboxGroupContext = React.createContext<CheckboxGroupContextValue | null>(null);

export interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 제어 모드 선택값 목록 */
  value?: string[];
  /** 비제어 모드 초기 선택값 목록 */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 그룹 전체 비활성화 */
  disabled?: boolean;
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    { className, value, defaultValue, onValueChange, disabled, children, ...props },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string[]>(defaultValue ?? []);
    const current = isControlled ? value : internal;

    const toggle = React.useCallback(
      (itemValue: string, next: boolean) => {
        const nextArr = next
          ? Array.from(new Set([...current, itemValue]))
          : current.filter((v) => v !== itemValue);
        if (!isControlled) setInternal(nextArr);
        onValueChange?.(nextArr);
      },
      [current, isControlled, onValueChange]
    );

    return (
      <CheckboxGroupContext.Provider value={{ value: current, toggle, disabled }}>
        <div
          ref={ref}
          role="group"
          data-node-id="1953:26531"
          className={cn("flex w-full flex-col gap-3", className)}
          {...props}
        >
          {children}
        </div>
      </CheckboxGroupContext.Provider>
    );
  }
);
CheckboxGroup.displayName = "CheckboxGroup";

export interface CheckboxGroupItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 그룹 선택값에서 이 항목을 식별하는 값 */
  value: string;
  /** 제목 */
  title?: React.ReactNode;
  /** 설명 문구 */
  description?: React.ReactNode;
  /** 들여쓰기 단계 */
  depth?: number;
  /** 체크 상태 오버라이드 */
  checked?: boolean;
  /** 부모(부분 선택) minus 표시 */
  indeterminate?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const CheckboxGroupItem = React.forwardRef<HTMLDivElement, CheckboxGroupItemProps>(
  (
    {
      className,
      style,
      value,
      title,
      description,
      depth = 0,
      checked,
      indeterminate = false,
      disabled,
      onCheckedChange,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(CheckboxGroupContext);
    if (!ctx) throw new Error("CheckboxGroupItem must be used within CheckboxGroup");
    const id = React.useId();
    const isDisabled = disabled || ctx.disabled;
    const isChecked = checked ?? ctx.value.includes(value);

    return (
      <div
        ref={ref}
        className={cn("flex w-full items-start gap-2.5", className)}
        style={depth > 0 ? { paddingLeft: depth * 16, paddingRight: depth * 16, ...style } : style}
        {...props}
      >
        <Checkbox
          id={id}
          className="mt-0.5"
          checked={isChecked}
          indeterminate={indeterminate}
          disabled={isDisabled}
          onCheckedChange={(next) => {
            ctx.toggle(value, next);
            onCheckedChange?.(next);
          }}
        />
        {(title != null || description != null) && (
          <span
            className={cn(
              "flex min-w-0 flex-1 flex-col gap-1",
              isDisabled && "cursor-not-allowed opacity-50"
            )}
          >
            {title != null && (
              <label
                htmlFor={id}
                className={cn(
                  "text-sm font-medium leading-5 text-foreground",
                  isDisabled ? "cursor-not-allowed" : "cursor-pointer"
                )}
              >
                {title}
              </label>
            )}
            {description != null && (
              <span className="text-xs leading-4 text-muted-foreground">{description}</span>
            )}
          </span>
        )}
      </div>
    );
  }
);
CheckboxGroupItem.displayName = "CheckboxGroupItem";

export { CheckboxGroup, CheckboxGroupItem };
