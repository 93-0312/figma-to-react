import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { inputVariants } from "./input";
import { ChevronDownIcon } from "./icons";

/**
 * FileInput — P.V UI Kit Input File 컴포넌트 (Page 1953:9019, Node 1953:18656).
 *
 * 구조: [Choose File 텍스트] [선택 파일명 / "No file chosen"] [우측 chevron]
 * - 컨테이너: rounded-[10px], 4종 사이즈 (xs, sm, md/default, lg), 150ms bezier 포커스 링
 * - 접근성: 네이티브 <input type="file"> 기반
 */

export interface FileInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "value">,
    Pick<VariantProps<typeof inputVariants>, "inputSize"> {
  /** 에러 상태(빨간 테두리) */
  invalid?: boolean;
  /** 좌측 "파일 선택" 문구 (Figma 기본: "Choose File") */
  chooseLabel?: React.ReactNode;
  /** 미선택 시 문구 (Figma 기본: "No file chosen") */
  placeholder?: string;
  /** 선택된 파일 표시 문자열 커스텀 포맷터 */
  formatFiles?: (files: File[]) => string;
  /** 파일 변경 콜백 */
  onFilesChange?: (files: File[]) => void;
  /** 컨테이너 클래스 */
  containerClassName?: string;
}

const defaultFormatFiles = (files: File[]) =>
  files.length === 1 ? files[0].name : `${files.length} files selected`;

const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
  (
    {
      className,
      containerClassName,
      inputSize,
      invalid = false,
      chooseLabel = "Choose File",
      placeholder = "No file chosen",
      formatFiles = defaultFormatFiles,
      onFilesChange,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const [files, setFiles] = React.useState<File[]>([]);

    return (
      <label
        className={cn(
          inputVariants({ inputSize, invalid }),
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          containerClassName
        )}
        data-node-id="1953:18656"
      >
        <input
          ref={ref}
          type="file"
          disabled={disabled}
          className={cn("sr-only", className)}
          onChange={(e) => {
            const next = Array.from(e.target.files ?? []);
            setFiles(next);
            onFilesChange?.(next);
            onChange?.(e);
          }}
          {...props}
        />
        <span className="shrink-0 px-1.5 font-medium text-foreground">
          {chooseLabel}
        </span>
        <span
          className={cn(
            "min-w-0 flex-1 truncate px-1 text-sm",
            files.length ? "text-foreground font-medium" : "text-muted-foreground"
          )}
        >
          {files.length ? formatFiles(files) : placeholder}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </label>
    );
  }
);
FileInput.displayName = "FileInput";

export { FileInput };
