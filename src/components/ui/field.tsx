import * as React from "react";
import { cn } from "../../lib/utils";
import { Label } from "./label";

/**
 * Field — P.V UI Kit Field 컴포넌트 (Page 1953:9016, Vertical Node 1953:20683, Horizontal Node 1953:20777).
 *
 * 구조: [Label(+필수 *)] + [컨트롤(children)] + [보조 영역(Description / Error / Validity)].
 * - Vertical: 세로 배치 (gap-2), 라벨(14px Pretendard medium) + 컨트롤 + 설명/에러(14px Pretendard regular)
 * - Horizontal: 가로 배치 (items-center justify-between), 라벨과 인풋 좌우 정렬
 *
 * 보조 텍스트: error가 우선 표시됨(error가 있으면 description은 숨김).
 */
export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  /** 필수 표시(*) */
  required?: boolean;
  /** 컨트롤과 label 을 연결할 id (label htmlFor + 컨트롤 id 동일 권장) */
  htmlFor?: string;
  /** 회색 설명 텍스트 (14px regular text-muted-foreground) */
  description?: React.ReactNode;
  /** 빨간 에러 텍스트 (14px regular text-destructive) */
  error?: React.ReactNode;
  /** 안내 박스 */
  validity?: React.ReactNode;
  /** 배치 방향: vertical (기본) | horizontal */
  orientation?: "vertical" | "horizontal";
  /** 폼 컨트롤 (Input, Select, Switch, Textarea 등) */
  children?: React.ReactNode;
}

const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  (
    {
      className,
      label,
      required = false,
      htmlFor,
      description,
      error,
      validity,
      orientation = "vertical",
      children,
      ...props
    },
    ref
  ) => {
    const isHorizontal = orientation === "horizontal";

    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full",
          isHorizontal ? "flex-col gap-1.5" : "flex-col gap-2",
          className
        )}
        data-node-id={isHorizontal ? "1953:20777" : "1953:20683"}
        {...props}
      >
        {isHorizontal ? (
          <div className="flex items-center justify-between gap-4">
            {label != null && (
              <Label
                htmlFor={htmlFor}
                state={error ? "error" : "default"}
                className="gap-1 cursor-pointer shrink-0"
              >
                {label}
                {required && (
                  <span className="text-destructive font-semibold" aria-hidden>
                    *
                  </span>
                )}
              </Label>
            )}
            <div className="flex-1 flex justify-end">{children}</div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {label != null && (
              <Label
                htmlFor={htmlFor}
                state={error ? "error" : "default"}
                className="gap-1 cursor-pointer"
              >
                {label}
                {required && (
                  <span className="text-destructive font-semibold" aria-hidden>
                    *
                  </span>
                )}
              </Label>
            )}
            {children}
          </div>
        )}

        {/* 보조 영역 */}
        {error != null ? (
          <p className="text-sm leading-5 text-destructive transition-all">
            {error}
          </p>
        ) : description != null ? (
          <p className="text-sm leading-5 text-muted-foreground transition-all">
            {description}
          </p>
        ) : null}

        {validity != null && (
          <div className="rounded-[10px] bg-secondary/50 p-2.5">
            <p className="text-xs leading-4 text-foreground">
              {validity}
            </p>
          </div>
        )}
      </div>
    );
  }
);
Field.displayName = "Field";

export { Field };
