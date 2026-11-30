import * as React from "react";
import { cn } from "../../lib/utils";
import { Input, inputVariants, type InputProps } from "./input";
import { SpinnerIcon } from "./icons";
import { Kbd } from "./kbd";

/**
 * InputGroup — P.V UI Kit Input Group 컴포넌트 (Page 1953:9018, Node 1953:19926).
 *
 * Input에 버튼, 뱃지, 단축키 칩, 로딩 스피너, 이너 라벨 등의 장식을 결합하는 래퍼.
 * - button: 우측 액션 버튼
 * - badge: 우측 뱃지
 * - kbd: 우측 단축키 칩
 * - loading: 우측 스피너 + 입력 비활성화
 * - innerLabel: 인풋 내부 상단 라벨 (세로 레이아웃)
 */
export interface InputGroupProps extends InputProps {
  button?: React.ReactNode;
  badge?: React.ReactNode;
  kbd?: React.ReactNode;
  loading?: boolean;
  innerLabel?: React.ReactNode;
}

const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  (
    {
      button,
      badge,
      kbd,
      loading = false,
      innerLabel,
      rightIcon,
      suffix,
      invalid = false,
      disabled,
      containerClassName,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const effectiveRightIcon = loading ? (
      <SpinnerIcon className="size-4 animate-spin text-muted-foreground" aria-label="loading" />
    ) : (
      rightIcon
    );

    // InnerLabel 레이아웃
    if (innerLabel != null) {
      return (
        <div
          data-node-id="1953:19926"
          className={cn(
            inputVariants({ inputSize: "md", invalid }),
            "h-auto flex-col items-stretch gap-1 py-2",
            containerClassName
          )}
        >
          <span className="flex items-center gap-1">
            <span className="min-w-0 flex-1 truncate px-1 text-sm font-medium text-foreground">
              {innerLabel}
            </span>
            {effectiveRightIcon != null && (
              <span className="inline-flex shrink-0 opacity-80 [&_svg]:size-4">
                {effectiveRightIcon}
              </span>
            )}
          </span>
          <Input
            ref={ref}
            disabled={isDisabled}
            containerClassName="h-5 rounded-none border-0 bg-transparent p-0 shadow-none focus-within:ring-0 has-[:disabled]:opacity-100"
            {...props}
          />
        </div>
      );
    }

    const addon =
      button != null || badge != null || kbd != null ? (
        <span className="-mr-1 inline-flex shrink-0 items-center gap-1.5">
          {badge}
          {kbd}
          {button}
        </span>
      ) : null;

    return (
      <Input
        ref={ref}
        invalid={invalid}
        disabled={isDisabled}
        rightIcon={effectiveRightIcon}
        containerClassName={containerClassName}
        suffix={
          suffix != null || addon != null ? (
            <>
              {suffix}
              {addon}
            </>
          ) : undefined
        }
        data-node-id="1953:19926"
        {...props}
      />
    );
  }
);
InputGroup.displayName = "InputGroup";

const InputGroupKbd = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => (
    <Kbd
      ref={ref}
      variant="default"
      className={cn("text-[11px]", className)}
      {...props}
    >
      {children}
    </Kbd>
  )
);
InputGroupKbd.displayName = "InputGroupKbd";

export { InputGroup, InputGroupKbd };
