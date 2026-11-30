import * as React from "react";
import { cn } from "../../lib/utils";
import { Input } from "./input";
import { selectTriggerVariants } from "./select";
import type { VariantProps } from "class-variance-authority";
import { ChevronDownIcon, CheckIcon, SearchIcon } from "./icons";

/**
 * ComboBox — P.V UI Kit Select & Combobox (Node 1953:13582, Page 1953:9034).
 *
 * P.V UI Kit & SEED Design 인터랙션:
 * - 4종 사이즈(xsmall, small, medium/default, large)와 SEED 150ms cubic-bezier(0.2, 0, 0, 1) 트랜지션
 * - 실시간 검색 Input 및 하이라이트/선택 WAI-ARIA combobox/listbox 패턴 완벽 지원
 * - 공식 Lucide 모듈러 아이콘(ChevronDownIcon, CheckIcon, SearchIcon) 연동
 * - rounded-[10px] 플로팅 패널 및 shadow-overlay
 */
export interface ComboBoxOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface ComboBoxOptionGroup {
  label: React.ReactNode;
  options: ComboBoxOption[];
}

export interface ComboBoxProps
  extends VariantProps<typeof selectTriggerVariants> {
  options: (ComboBoxOption | ComboBoxOptionGroup)[];
  /** 제어 값 */
  value?: string;
  /** 비제어 초기 값 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 트리거 placeholder */
  placeholder?: React.ReactNode;
  /** 검색 Input placeholder */
  searchPlaceholder?: string;
  /** 결과 없음 문구 */
  emptyText?: React.ReactNode;
  /** 패널 상단 검색 Input 표시 */
  showInsideInput?: boolean;
  /** 목록 하단 페이드 */
  fadeBottom?: boolean;
  disabled?: boolean;
  /** 트리거 클래스 */
  className?: string;
  /** 패널 클래스 */
  contentClassName?: string;
  id?: string;
  name?: string;
}

function isGroup(
  entry: ComboBoxOption | ComboBoxOptionGroup
): entry is ComboBoxOptionGroup {
  return (entry as ComboBoxOptionGroup).options !== undefined;
}

const ComboBox = React.forwardRef<HTMLButtonElement, ComboBoxProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "선택해 주세요…",
      searchPlaceholder = "검색…",
      emptyText = "결과가 없습니다.",
      showInsideInput = true,
      fadeBottom = true,
      disabled = false,
      inputSize,
      invalid,
      className,
      contentClassName,
      id,
      name,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<string | undefined>(
      defaultValue
    );
    const current = isControlled ? value : internal;

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [highlight, setHighlight] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);
    const searchRef = React.useRef<HTMLInputElement>(null);
    const listboxId = React.useId();

    const flatAll = React.useMemo(
      () => options.flatMap((e) => (isGroup(e) ? e.options : [e])),
      [options]
    );
    const selected = flatAll.find((o) => o.value === current);

    const match = (o: ComboBoxOption) =>
      query.trim() === "" ||
      String(typeof o.label === "string" ? o.label : o.value)
        .toLowerCase()
        .includes(query.trim().toLowerCase());

    const filtered = React.useMemo(() => {
      const groups = options
        .map((e) =>
          isGroup(e)
            ? { label: e.label as React.ReactNode | null, options: e.options.filter(match) }
            : { label: null, options: [e].filter(match) }
        )
        .filter((g) => g.options.length > 0);
      return groups;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options, query]);
    const flat = filtered.flatMap((g) => g.options);
    const enabled = flat.filter((o) => !o.disabled);

    const openPanel = () => {
      setQuery("");
      const idx = flat.findIndex((o) => o.value === current && !o.disabled);
      setHighlight(idx >= 0 ? idx : 0);
      setOpen(true);
    };

    const close = (refocus = true) => {
      setOpen(false);
      if (refocus) triggerRef.current?.focus();
    };

    // 바깥 클릭으로 닫기
    React.useEffect(() => {
      if (!open) return;
      const onPointerDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", onPointerDown);
      return () => document.removeEventListener("mousedown", onPointerDown);
    }, [open]);

    // 열릴 때 검색 Input 포커스
    React.useEffect(() => {
      if (open && showInsideInput) searchRef.current?.focus();
    }, [open, showInsideInput]);

    const choose = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
      close();
    };

    const moveHighlight = (dir: 1 | -1) => {
      if (!enabled.length) return;
      const currentFlatIdx = flat[highlight];
      const enabledIdx = enabled.findIndex((o) => o === currentFlatIdx);
      const next =
        enabled[(Math.max(enabledIdx, 0) + dir + enabled.length) % enabled.length];
      setHighlight(flat.indexOf(next));
    };

    const onNavKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveHighlight(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveHighlight(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const opt = flat[highlight];
        if (opt && !opt.disabled) choose(opt.value);
      } else if (e.key === "Escape" || e.key === "Tab") {
        e.preventDefault();
        close();
      }
    };

    const optionId = (idx: number) => `${listboxId}-opt-${idx}`;
    let flatIdx = -1;

    return (
      <div ref={rootRef} className="relative">
        <button
          ref={triggerRef}
          type="button"
          id={id}
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          data-node-id="1953:13582"
          className={cn(selectTriggerVariants({ inputSize, invalid }), className)}
          onClick={() => (open ? close() : openPanel())}
          onKeyDown={(e) => {
            if (!open) {
              if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPanel();
              }
              return;
            }
            if (!showInsideInput) onNavKeyDown(e);
          }}
        >
          <span className={cn("truncate", !selected && "text-muted-foreground")}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDownIcon
            size={16}
            className={cn(
              "shrink-0 opacity-50 transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              open && "rotate-180"
            )}
          />
        </button>

        {name != null && (
          <input type="hidden" name={name} value={current ?? ""} />
        )}

        {open && (
          <div
            className={cn(
              "absolute left-0 top-full z-50 mt-1.5 flex w-full flex-col overflow-hidden rounded-[10px] border border-border bg-popover shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              contentClassName
            )}
            data-node-id="1953:13582"
          >
            {showInsideInput && (
              <div className="border-b border-border p-2">
                <Input
                  ref={searchRef}
                  inputSize="sm"
                  containerClassName="border-border"
                  leftIcon={<SearchIcon size={14} className="text-muted-foreground" />}
                  placeholder={searchPlaceholder}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlight(0);
                  }}
                  onKeyDown={onNavKeyDown}
                  role="combobox"
                  aria-expanded={open}
                  aria-controls={listboxId}
                  aria-activedescendant={
                    flat[highlight] ? optionId(highlight) : undefined
                  }
                  aria-autocomplete="list"
                />
              </div>
            )}

            {flat.length === 0 ? (
              <div
                role="listbox"
                id={listboxId}
                className="flex items-center justify-center p-3 text-xs text-muted-foreground"
              >
                <span>{emptyText}</span>
              </div>
            ) : (
              <div className="relative">
                <div
                  role="listbox"
                  id={listboxId}
                  aria-label={typeof placeholder === "string" ? placeholder : undefined}
                  className="flex max-h-64 flex-col gap-0.5 overflow-auto p-1.5"
                >
                  {filtered.map((group, gi) => (
                    <React.Fragment key={gi}>
                      {group.label != null && (
                        <div
                          role="presentation"
                          className="flex flex-col gap-0.5 px-2"
                        >
                          {gi > 0 && (
                            <div className="py-1" role="separator">
                              <div className="border-t border-border" />
                            </div>
                          )}
                          <div className="flex h-6 items-center text-xs font-semibold text-muted-foreground">
                            <span className="min-w-0 flex-1 truncate">
                              {group.label}
                            </span>
                          </div>
                        </div>
                      )}
                      {group.options.map((opt) => {
                        flatIdx += 1;
                        const idx = flatIdx;
                        const isSelected = opt.value === current;
                        const isHighlighted = idx === highlight;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="option"
                            id={optionId(idx)}
                            aria-selected={isSelected}
                            disabled={opt.disabled}
                            tabIndex={-1}
                            className={cn(
                              "flex h-8 w-full items-center gap-1.5 rounded-[6px] px-2 text-left text-xs font-medium outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                              "disabled:pointer-events-none disabled:opacity-50",
                              isSelected
                                ? "bg-primary/10 text-primary font-semibold"
                                : isHighlighted
                                ? "bg-secondary text-foreground"
                                : "text-foreground hover:bg-secondary/60"
                            )}
                            onMouseEnter={() => setHighlight(idx)}
                            onClick={() => choose(opt.value)}
                          >
                            <span className="flex size-4 shrink-0 items-center justify-center">
                              {isSelected ? <CheckIcon size={14} className="text-primary" /> : null}
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
                {fadeBottom && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-px bottom-0 h-4 rounded-b-[10px] bg-gradient-to-t from-popover to-transparent"
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
ComboBox.displayName = "ComboBox";

export { ComboBox };
