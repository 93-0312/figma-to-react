import * as React from "react";
import { cn } from "../../lib/utils";
import { CheckIcon, MinusIcon } from "./icons";

/**
 * P.V UI Kit Checkbox — SEED Design 인터랙션 규격 적용
 *
 * - Figma Node: 1953:26531 (Page 1953:9009 "Checkbox •")
 * - SEED Interaction:
 *   - 탭/클릭 시 미세 햅틱 축소 (active:scale-[0.92])
 *   - 체크 아이콘의 부드러운 스케일 스프링 애니메이션 (scale-0 -> scale-100)
 *   - 150ms cubic-bezier(0.2, 0, 0, 1) 가속도 곡선
 * - P.V UI Kit 스펙:
 *   - Checked 상태: False / True / Indeterminate
 *   - State: Default / Focus / Error Focus / Disabled
 *   - 공식 Lucide 아이콘(CheckIcon, MinusIcon) 연동
 */

export interface CheckboxProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "checked" | "defaultChecked" | "onChange" | "size"
  > {
  /** 제어 모드 체크 상태 */
  checked?: boolean;
  /** 비제어 모드 초기 체크 상태 */
  defaultChecked?: boolean;
  /** 부모(부분 선택) 상태 — minus 바 표시 */
  indeterminate?: boolean;
  /** 에러 상태 */
  invalid?: boolean;
  /** 모바일 사이즈(18px). 기본은 데스크톱 16px */
  mobile?: boolean;
  /** 우측 라벨 */
  label?: React.ReactNode;
  /** 라벨 하단 보조 설명 */
  description?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      indeterminate = false,
      disabled = false,
      invalid = false,
      mobile = false,
      label,
      description,
      onCheckedChange,
      className,
      ...inputProps
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internal, setInternal] = React.useState(defaultChecked ?? false);
    const isChecked = isControlled ? checked : internal;

    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const showCheck = isChecked && !indeterminate;
    const showMinus = isChecked && indeterminate;

    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = Boolean(indeterminate && isChecked);
      }
    }, [indeterminate, isChecked]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked;
      if (!isControlled) setInternal(next);
      onCheckedChange?.(next);
    };

    return (
      <label
        className={cn(
          "group inline-flex shrink-0 select-none items-start gap-2",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <input
          ref={inputRef}
          type="checkbox"
          className="peer sr-only"
          checked={isControlled ? checked : undefined}
          defaultChecked={isControlled ? undefined : defaultChecked}
          disabled={disabled}
          onChange={handleChange}
          {...inputProps}
        />

        {/* 체크박스 박스 본체 (SEED active:scale-[0.92] 햅틱 모션) */}
        <span
          aria-hidden="true"
          className={cn(
            "relative mt-0.5 flex shrink-0 items-center justify-center rounded-[4px] border",
            "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            "active:scale-[0.92] group-has-[:disabled]:active:scale-100",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
            mobile ? "size-[18px]" : "size-4",
            invalid
              ? "border-destructive peer-focus-visible:ring-destructive/30"
              : "peer-focus-visible:ring-blue-500/30",
            isChecked
              ? "border-primary bg-primary text-primary-foreground shadow-xs"
              : "border-input bg-card shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600"
          )}
        >
          {/* 체크 아이콘 (스케일 인 애니메이션) */}
          <CheckIcon
            size={mobile ? 13 : 11}
            strokeWidth={3}
            className={cn(
              "transition-transform duration-150 ease-out",
              showCheck ? "scale-100 opacity-100" : "scale-0 opacity-0"
            )}
          />

          {/* 부분 선택 마이너스 아이콘 */}
          {showMinus && (
            <MinusIcon
              size={mobile ? 13 : 11}
              strokeWidth={3}
              className="scale-100 text-primary-foreground"
            />
          )}
        </span>

        {/* 텍스트 라벨 & 설명 슬롯 */}
        {(label || description) && (
          <div className="flex flex-col gap-0.5 leading-none">
            {label && (
              <span className="text-sm font-medium text-foreground transition-colors group-hover:text-foreground/90">
                {label}
              </span>
            )}
            {description && (
              <span className="text-xs text-muted-foreground">
                {description}
              </span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
