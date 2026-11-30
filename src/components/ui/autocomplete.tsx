import * as React from "react";
import { cn } from "../../lib/utils";
import { Input, type InputProps } from "./input";

/**
 * Autocomplete — P.V UI Kit Input Autocomplete (Node 1953:13582, Page 1953:9034).
 *
 * P.V UI Kit & SEED Design 인터랙션:
 * - 디자인 시스템 Input (Node 1953:18886) 기반의 타이핑 자동 완성 패널
 * - rounded-[10px] 패널, SEED 150ms cubic-bezier(0.2, 0, 0, 1) 페이드/스케일 진입
 * - WAI-ARIA role="combobox", aria-autocomplete="list" 완벽 지원
 */
export interface AutocompleteOption {
  value: string;
  label?: React.ReactNode;
}

export interface AutocompleteProps
  extends Omit<InputProps, "value" | "defaultValue" | "onChange" | "onSelect"> {
  /** 제안 목록 */
  options: (string | AutocompleteOption)[];
  /** 입력 텍스트(제어) */
  value?: string;
  /** 비제어 초기 텍스트 */
  defaultValue?: string;
  /** 입력/선택으로 텍스트가 바뀔 때 */
  onValueChange?: (value: string) => void;
  /** 항목 확정(Enter/클릭) 시 */
  onSelect?: (value: string) => void;
  /** 결과 없음 문구 */
  emptyText?: React.ReactNode;
  /** 패널 하단 페이드 */
  fadeOnBottom?: boolean;
  /** 패널 클래스 */
  contentClassName?: string;
}

const Autocomplete = React.forwardRef<HTMLInputElement, AutocompleteProps>(
  (
    {
      options,
      value,
      defaultValue = "",
      onValueChange,
      onSelect,
      emptyText = "결과가 없습니다.",
      fadeOnBottom = false,
      contentClassName,
      onKeyDown,
      onFocus,
      disabled,
      ...inputProps
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState(defaultValue);
    const text = isControlled ? value : internal;

    const [open, setOpen] = React.useState(false);
    const [highlight, setHighlight] = React.useState(0);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
    const listboxId = React.useId();

    const normalized = React.useMemo(
      () =>
        options.map((o) =>
          typeof o === "string"
            ? { value: o, label: o as React.ReactNode }
            : { value: o.value, label: o.label ?? o.value }
        ),
      [options]
    );
    const filtered = React.useMemo(() => {
      const q = text.trim().toLowerCase();
      if (q === "") return normalized;
      return normalized.filter((o) => o.value.toLowerCase().includes(q));
    }, [normalized, text]);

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

    const setText = (v: string) => {
      if (!isControlled) setInternal(v);
      onValueChange?.(v);
    };

    const choose = (v: string) => {
      setText(v);
      onSelect?.(v);
      setOpen(false);
      inputRef.current?.focus();
    };

    const moveHighlight = (dir: 1 | -1) => {
      if (!filtered.length) return;
      setHighlight((h) => (h + dir + filtered.length) % filtered.length);
    };

    const optionId = (idx: number) => `${listboxId}-opt-${idx}`;

    return (
      <div ref={rootRef} className="relative">
        <Input
          ref={inputRef}
          disabled={disabled}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setHighlight(0);
            setOpen(true);
          }}
          onFocus={(e) => {
            setOpen(true);
            onFocus?.(e);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) setOpen(true);
              else moveHighlight(1);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              moveHighlight(-1);
            } else if (e.key === "Enter") {
              if (open && filtered[highlight]) {
                e.preventDefault();
                choose(filtered[highlight].value);
              }
            } else if (e.key === "Escape") {
              setOpen(false);
            }
            onKeyDown?.(e);
          }}
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={
            open && filtered[highlight] ? optionId(highlight) : undefined
          }
          aria-autocomplete="list"
          data-node-id="1953:13582"
          {...inputProps}
        />

        {open && (
          <div
            className={cn(
              "absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-[10px] border border-border bg-popover shadow-overlay animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              contentClassName
            )}
            data-node-id="1953:13582"
          >
            {filtered.length === 0 ? (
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
                  className="flex max-h-64 flex-col gap-0.5 overflow-auto p-1.5"
                >
                  {filtered.map((opt, idx) => {
                    const isHighlighted = idx === highlight;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        id={optionId(idx)}
                        aria-selected={isHighlighted}
                        tabIndex={-1}
                        className={cn(
                          "flex h-8 w-full items-center gap-1.5 rounded-[6px] px-2 text-left text-xs font-medium outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                          isHighlighted
                            ? "bg-secondary text-foreground font-semibold"
                            : "text-foreground hover:bg-secondary/60"
                        )}
                        onMouseEnter={() => setHighlight(idx)}
                        onClick={() => choose(opt.value)}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {fadeOnBottom && (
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
Autocomplete.displayName = "Autocomplete";

export { Autocomplete };
