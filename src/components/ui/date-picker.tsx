import * as React from "react";
import { cn } from "../../lib/utils";
import { Input, type InputProps } from "./input";
import { Calendar, type CalendarProps } from "./calendar";
import { CalendarIcon, ChevronDownIcon } from "./icons";

/**
 * DatePicker — P.V UI Kit Date Picker (Page 1999:6574, Node 1999:6891).
 * Input 트리거(캘린더 아이콘 + 선택 날짜 + 셰브론) 아래에 Calendar 팝업이 뜨는 합성 컴포넌트.
 *
 * - 트리거: Input (LeftIcon: CalendarIcon, RightIcon: ChevronDownIcon)
 * - 팝업: rounded-[14px], border border-border, shadow-lg, SEED 150ms bezier 진입
 */
export interface DatePickerProps
  extends Pick<InputProps, "inputSize" | "invalid">,
    Pick<
      CalendarProps,
      "withPresets" | "presets" | "monthYearControl" | "isDateDisabled" | "today"
    > {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  formatDate?: (date: Date) => string;
  disabled?: boolean;
  defaultOpen?: boolean;
  id?: string;
  name?: string;
  className?: string;
  calendarClassName?: string;
}

function defaultFormatDate(d: Date): string {
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const day = d.getDate();
  const mod10 = day % 10;
  const mod100 = day % 100;
  const suffix =
    mod100 >= 11 && mod100 <= 13
      ? "th"
      : mod10 === 1
        ? "st"
        : mod10 === 2
          ? "nd"
          : mod10 === 3
            ? "rd"
            : "th";
  return `${MONTHS[d.getMonth()]} ${day}${suffix}, ${d.getFullYear()}`;
}

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      value,
      defaultValue = null,
      onValueChange,
      placeholder = "Pick a date",
      formatDate = defaultFormatDate,
      disabled = false,
      defaultOpen = false,
      inputSize,
      invalid,
      withPresets,
      presets,
      monthYearControl,
      isDateDisabled,
      today,
      id,
      name,
      className,
      calendarClassName,
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<Date | null>(defaultValue);
    const current = isControlled ? (value ?? null) : internal;

    const [open, setOpen] = React.useState(defaultOpen);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const dialogId = React.useId();

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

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

    const choose = (d: Date) => {
      if (!isControlled) setInternal(d);
      onValueChange?.(d);
      setOpen(false);
      inputRef.current?.focus();
    };

    return (
      <div ref={rootRef} className="relative inline-block" data-node-id="1999:6891">
        <Input
          ref={inputRef}
          id={id}
          readOnly
          disabled={disabled}
          inputSize={inputSize}
          invalid={invalid}
          value={current ? formatDate(current) : ""}
          placeholder={placeholder}
          leftIcon={<CalendarIcon className="size-4 text-muted-foreground" />}
          rightIcon={<ChevronDownIcon className="size-4 text-muted-foreground" />}
          containerClassName={cn("cursor-pointer select-none", className)}
          className="cursor-pointer"
          role="combobox"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          onClick={() => !disabled && setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
        />

        {name != null && (
          <input type="hidden" name={name} value={current ? toISO(current) : ""} />
        )}

        {open && (
          <div
            id={dialogId}
            role="dialog"
            aria-label="Choose date"
            className="absolute left-0 top-full z-50 mt-1.5 transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                setOpen(false);
                inputRef.current?.focus();
              }
            }}
          >
            <Calendar
              value={current}
              onValueChange={choose}
              defaultMonth={current ?? undefined}
              withPresets={withPresets}
              presets={presets}
              monthYearControl={monthYearControl}
              isDateDisabled={isDateDisabled}
              today={today}
              className={cn("shadow-xl border border-border", calendarClassName)}
            />
          </div>
        )}
      </div>
    );
  }
);
DatePicker.displayName = "DatePicker";

export { DatePicker, defaultFormatDate };
