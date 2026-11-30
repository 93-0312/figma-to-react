import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ChevronDownIcon, CheckIcon, SearchIcon, CloseIcon } from "./icons";

/**
 * P.V UI Kit Select & Combobox — SEED Design 인터랙션 규격 적용
 *
 * - Figma Node: 1953:13582 (Page 1953:9034 "Select & Combobox •")
 * - 4가지 공식 사이즈: xsmall(28px), small(32px), medium/default(36px), large(44px)
 * - 1 Line & 2 Lines(설명 서브텍스트) 옵션 지원
 * - Combobox(검색형) 모드 지원 (`searchable` prop)
 * - SEED 모션: 150ms cubic-bezier(0.2, 0, 0, 1) 부드러운 팝오버 트랜지션
 */

export interface SelectOption {
  value: string;
  label: React.ReactNode;
  /** 보조 설명 (Figma 2 Lines) */
  description?: React.ReactNode;
  /** 라벨 앞 아이콘 */
  icon?: React.ReactNode;
  disabled?: boolean;
}

const selectTriggerVariants = cva(
  "group flex w-full select-none items-center justify-between border bg-card text-foreground shadow-xs " +
    "transition-[border-color,box-shadow,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] " +
    "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
    "disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        xsmall: "h-7 px-2 text-xs gap-1.5 rounded-radius",
        small: "h-8 px-2.5 text-xs gap-2 rounded-radius",
        medium: "h-9 px-3 text-sm gap-2 rounded-radius",
        large: "h-11 px-3.5 text-base gap-2.5 rounded-radius",
        // 레거시 호환 alias
        sm: "h-7 px-2 text-xs gap-1.5 rounded-radius",
        md: "h-9 px-3 text-sm gap-2 rounded-radius",
        lg: "h-11 px-3.5 text-base gap-2.5 rounded-radius",
      },
      invalid: {
        true: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
        false: "border-input focus-visible:border-blue-500 focus-visible:ring-blue-500/20",
      },
    },
    defaultVariants: {
      inputSize: "medium",
      invalid: false,
    },
  }
);

export interface SelectProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange">,
    VariantProps<typeof selectTriggerVariants> {
  options: SelectOption[];
  /** 제어 값 */
  value?: string;
  /** 비제어 초기 값 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: React.ReactNode;
  disabled?: boolean;
  /** 검색 가능한 콤보박스 모드 활성화 */
  searchable?: boolean;
  /** 선택 해제(클리어) 가능 여부 */
  clearable?: boolean;
  /** 트리거 좌측 아이콘/장식 (Figma Show Prepend) */
  leftIcon?: React.ReactNode;
  /** 패널 클래스 */
  contentClassName?: string;
  name?: string;
}

const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "선택해 주세요…",
      disabled = false,
      inputSize = "medium",
      invalid = false,
      searchable = false,
      clearable = false,
      leftIcon,
      className,
      contentClassName,
      id,
      name,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [internal, setInternal] = React.useState<string | undefined>(
      defaultValue ?? options.find((o) => !o.disabled)?.value
    );

    const isControlled = value !== undefined;
    const current = isControlled ? value : internal;
    const selected = options.find((o) => o.value === current);

    const rootRef = React.useRef<HTMLDivElement>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    const searchInputRef = React.useRef<HTMLInputElement>(null);
    const generatedId = React.useId();
    const listboxId = `${id ?? generatedId}-listbox`;

    // 팝오버 외부 클릭 시 닫기
    React.useEffect(() => {
      if (!open) return;
      const handleClick = (e: MouseEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) {
          setOpen(false);
          setSearchQuery("");
        }
      };
      window.addEventListener("mousedown", handleClick);
      return () => window.removeEventListener("mousedown", handleClick);
    }, [open]);

    // 팝오버 열릴 때 포커스 및 검색창 포커스
    React.useEffect(() => {
      if (!open) return;
      if (searchable && searchInputRef.current) {
        searchInputRef.current.focus();
      } else {
        const items = Array.from(
          listRef.current?.querySelectorAll<HTMLButtonElement>(
            "[data-select-item]:not([disabled])"
          ) ?? []
        );
        if (items.length === 0) return;
        const selectedEl = items.find(
          (el) => el.getAttribute("data-value") === current
        );
        (selectedEl ?? items[0])?.focus();
      }
    }, [open, current, searchable]);

    const choose = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
      setOpen(false);
      setSearchQuery("");
      rootRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) setInternal("");
      onValueChange?.("");
    };

    const filteredOptions = React.useMemo(() => {
      if (!searchable || !searchQuery.trim()) return options;
      const q = searchQuery.toLowerCase();
      return options.filter((opt) => {
        const labelStr = typeof opt.label === "string" ? opt.label : opt.value;
        const descStr = typeof opt.description === "string" ? opt.description : "";
        return labelStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q);
      });
    }, [options, searchable, searchQuery]);

    const moveFocus = (dir: 1 | -1) => {
      const items = Array.from(
        listRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-select-item]:not([disabled])"
        ) ?? []
      );
      if (items.length === 0) return;
      const idx = items.findIndex((el) => el === document.activeElement);
      const next = items[(idx + dir + items.length) % items.length];
      next?.focus();
    };

    return (
      <div ref={rootRef} className="relative w-full">
        <button
          ref={ref}
          type="button"
          id={id}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          data-node-id="1953:13582"
          className={cn(selectTriggerVariants({ inputSize, invalid }), className)}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen(true);
            }
          }}
          {...props}
        >
          <div className="flex min-w-0 items-center gap-2 truncate">
            {leftIcon ? (
              <span className="shrink-0 text-muted-foreground [&_svg]:size-4">
                {leftIcon}
              </span>
            ) : null}

            {selected?.icon ? (
              <span className="shrink-0 [&_svg]:size-4">{selected.icon}</span>
            ) : null}

            <span
              className={cn(
                "truncate",
                !selected && "text-muted-foreground/70"
              )}
            >
              {selected ? selected.label : placeholder}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 pl-2">
            {clearable && selected && !disabled ? (
              <span
                role="button"
                tabIndex={-1}
                onClick={handleClear}
                aria-label="선택 해제"
                className="inline-flex size-4 items-center justify-center rounded-full bg-neutral-200 text-neutral-600 hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700"
              >
                <CloseIcon size={10} strokeWidth={2.5} />
              </span>
            ) : null}

            <ChevronDownIcon
              size={16}
              className={cn(
                "opacity-50 transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                open && "rotate-180"
              )}
            />
          </div>
        </button>

        {name != null && (
          <input type="hidden" name={name} value={current ?? ""} />
        )}

        {/* 드롭다운 패널 (SEED 150ms 팝오버 애니메이션) */}
        {open && (
          <div
            ref={listRef}
            role="listbox"
            id={listboxId}
            tabIndex={-1}
            className={cn(
              "absolute left-0 top-full z-50 mt-1 flex max-h-72 w-full flex-col overflow-hidden rounded-radius-xl border border-border bg-popover p-1 shadow-lg",
              "animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              contentClassName
            )}
            onKeyDown={(e) => {
              if (e.key === "Escape" || e.key === "Tab") {
                e.preventDefault();
                setOpen(false);
                setSearchQuery("");
                rootRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                moveFocus(1);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                moveFocus(-1);
              }
            }}
          >
            {/* 검색 콤보박스 모드 Input */}
            {searchable && (
              <div className="relative mb-1 flex items-center border-b border-border/60 px-2 pb-1.5 pt-1">
                <SearchIcon size={14} className="mr-2 shrink-0 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            )}

            {/* 옵션 목록 */}
            <div className="flex max-h-56 flex-col gap-0.5 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-4 text-center text-xs text-muted-foreground">
                  검색 결과가 없습니다.
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = opt.value === current;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      data-select-item=""
                      data-value={opt.value}
                      className={cn(
                        "flex w-full items-center justify-between rounded-radius-lg px-2.5 py-1.5 text-left text-xs transition-colors outline-none",
                        "hover:bg-neutral-100 focus-visible:bg-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:bg-neutral-800",
                        "disabled:pointer-events-none disabled:opacity-40",
                        isSelected
                          ? "bg-primary/10 font-semibold text-primary dark:bg-primary/20 dark:text-blue-400"
                          : "text-foreground"
                      )}
                      onClick={() => choose(opt.value)}
                    >
                      <div className="flex min-w-0 items-center gap-2 truncate">
                        {opt.icon ? (
                          <span className="shrink-0 [&_svg]:size-4">{opt.icon}</span>
                        ) : null}
                        <div className="flex flex-col truncate">
                          <span className="truncate">{opt.label}</span>
                          {opt.description && (
                            <span className="text-[11px] font-normal text-muted-foreground truncate">
                              {opt.description}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <CheckIcon
                          size={14}
                          strokeWidth={2.5}
                          className="shrink-0 text-primary dark:text-blue-400"
                        />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select, Select as Combobox, Select as SelectAndCombobox, selectTriggerVariants };
