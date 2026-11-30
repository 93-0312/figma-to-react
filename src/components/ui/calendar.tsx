import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ActionButton } from "./action-button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "./icons";

/**
 * Calendar — P.V UI Kit Calendar (Page 1999:6574, Node 1999:6911).
 *
 * 날짜 계산은 순수 자바스크립트 Date 객체를 사용.
 * - Single / Range 선택 모드
 * - Presets 열 (Today, Tomorrow, In 3 days, In a week)
 * - monthYearControl: "string" | "inputs"
 * - SEED 150ms 부드러운 호버 및 선택 애니메이션
 */
export interface DateRange {
  from?: Date;
  to?: Date;
}

export interface CalendarPreset {
  label: React.ReactNode;
  /** 오늘 기준 상대 일수 (Today=0, Tomorrow=1 …) */
  days: number;
}

export const DEFAULT_CALENDAR_PRESETS: CalendarPreset[] = [
  { label: "Today", days: 0 },
  { label: "Tomorrow", days: 1 },
  { label: "In 3 days", days: 3 },
  { label: "In a week", days: 7 },
];

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_NAMES_SHORT = MONTH_NAMES.map((m) => m.slice(0, 3));

/* ---------- 날짜 유틸 ---------- */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isSameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a && !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth() + n, 1);
const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* ---------- .CalendarDate 셀 ---------- */
const calendarDateVariants = cva(
  "relative flex size-9 shrink-0 select-none items-center justify-center outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
  {
    variants: {
      cell: {
        default: "rounded-[8px] text-sm font-medium text-foreground",
        muted: "rounded-[8px] text-xs font-medium text-muted-foreground opacity-70",
        hover: "rounded-[8px] bg-secondary text-sm text-foreground",
        selected: "rounded-[8px] bg-primary text-sm font-semibold text-primary-foreground shadow-xs",
        range: "rounded-none bg-secondary/80 text-sm text-foreground",
        rangeLeft: "rounded-l-[8px] rounded-r-none bg-primary text-sm font-semibold text-primary-foreground shadow-xs",
        rangeRight: "rounded-r-[8px] rounded-l-none bg-primary text-sm font-semibold text-primary-foreground shadow-xs",
        nextMonth: "rounded-[8px] text-sm text-muted-foreground opacity-60",
      },
    },
    defaultVariants: { cell: "default" },
  }
);

export interface CalendarDateCellProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof calendarDateVariants> {
  isToday?: boolean;
  selectable?: boolean;
}

const CalendarDateCell = React.forwardRef<HTMLButtonElement, CalendarDateCellProps>(
  ({ className, cell, isToday = false, selectable = true, tabIndex, children, ...props }, ref) => {
    const interactive = selectable && (cell === "default" || cell === "nextMonth" || cell == null);
    return (
      <button
        ref={ref}
        type="button"
        tabIndex={selectable ? tabIndex : -1}
        disabled={!selectable}
        className={cn(
          calendarDateVariants({ cell }),
          interactive &&
            "hover:bg-secondary hover:text-foreground focus-visible:bg-secondary active:scale-[0.95]",
          !selectable && "cursor-default",
          className
        )}
        {...props}
      >
        {children}
        {isToday && (
          <span
            aria-hidden
            className="absolute bottom-[5px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-current"
          />
        )}
      </button>
    );
  }
);
CalendarDateCell.displayName = "CalendarDateCell";

export interface CalendarProps {
  mode?: "single" | "range";
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  withPresets?: boolean;
  presets?: CalendarPreset[];
  monthYearControl?: "string" | "inputs";
  isDateDisabled?: (date: Date) => boolean;
  today?: Date;
  weekdayLabels?: string[];
  className?: string;
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      mode = "single",
      value,
      defaultValue = null,
      onValueChange,
      rangeValue,
      defaultRangeValue,
      onRangeChange,
      month,
      defaultMonth,
      onMonthChange,
      withPresets = true,
      presets = DEFAULT_CALENDAR_PRESETS,
      monthYearControl = "string",
      isDateDisabled,
      today: todayProp,
      weekdayLabels = WEEKDAY_LABELS,
      className,
    },
    ref
  ) => {
    const today = React.useMemo(
      () => startOfDay(todayProp ?? new Date()),
      [todayProp]
    );

    const isValueControlled = value !== undefined;
    const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue);
    const selected = isValueControlled ? (value ?? null) : internalValue;

    const isRangeControlled = rangeValue !== undefined;
    const [internalRange, setInternalRange] = React.useState<DateRange>(
      defaultRangeValue ?? {}
    );
    const range = isRangeControlled ? (rangeValue ?? {}) : internalRange;

    const isMonthControlled = month !== undefined;
    const [internalMonth, setInternalMonth] = React.useState<Date>(() =>
      addMonths(defaultMonth ?? selected ?? range.from ?? today, 0)
    );
    const viewMonth = isMonthControlled ? addMonths(month as Date, 0) : internalMonth;
    const setViewMonth = (m: Date) => {
      if (!isMonthControlled) setInternalMonth(m);
      onMonthChange?.(m);
    };

    const [focusedDate, setFocusedDate] = React.useState<Date>(
      () => selected ?? range.from ?? today
    );
    const focusPendingRef = React.useRef(false);
    const gridRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      if (!focusPendingRef.current) return;
      focusPendingRef.current = false;
      gridRef.current
        ?.querySelector<HTMLButtonElement>(`[data-date="${toKey(focusedDate)}"]`)
        ?.focus();
    }, [focusedDate, viewMonth]);

    const selectDate = (d: Date) => {
      if (isDateDisabled?.(d)) return;
      if (!isSameMonth(d, viewMonth)) setViewMonth(addMonths(d, 0));
      setFocusedDate(d);
      if (mode === "range") {
        let next: DateRange;
        if (!range.from || (range.from && range.to)) next = { from: d };
        else if (d < range.from) next = { from: d, to: range.from };
        else next = { from: range.from, to: d };
        if (!isRangeControlled) setInternalRange(next);
        onRangeChange?.(next);
      } else {
        if (!isValueControlled) setInternalValue(d);
        onValueChange?.(d);
      }
    };

    const moveFocus = (next: Date) => {
      if (!isSameMonth(next, viewMonth)) setViewMonth(addMonths(next, 0));
      focusPendingRef.current = true;
      setFocusedDate(next);
    };

    const onGridKeyDown = (e: React.KeyboardEvent) => {
      const map: Record<string, () => Date> = {
        ArrowLeft: () => addDays(focusedDate, -1),
        ArrowRight: () => addDays(focusedDate, 1),
        ArrowUp: () => addDays(focusedDate, -7),
        ArrowDown: () => addDays(focusedDate, 7),
        Home: () => addDays(focusedDate, -focusedDate.getDay()),
        End: () => addDays(focusedDate, 6 - focusedDate.getDay()),
        PageUp: () => {
          const last = new Date(focusedDate.getFullYear(), focusedDate.getMonth(), 0).getDate();
          return new Date(focusedDate.getFullYear(), focusedDate.getMonth() - 1, Math.min(focusedDate.getDate(), last));
        },
        PageDown: () => {
          const last = new Date(focusedDate.getFullYear(), focusedDate.getMonth() + 2, 0).getDate();
          return new Date(focusedDate.getFullYear(), focusedDate.getMonth() + 1, Math.min(focusedDate.getDate(), last));
        },
      };
      const fn = map[e.key];
      if (!fn) return;
      e.preventDefault();
      moveFocus(fn());
    };

    const monthStart = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
    const offset = monthStart.getDay();
    const weekCount = Math.ceil((offset + daysInMonth) / 7);
    const weeks: Date[][] = Array.from({ length: weekCount }, (_, w) =>
      Array.from({ length: 7 }, (_, i) => addDays(monthStart, w * 7 + i - offset))
    );

    const cellType = (d: Date): NonNullable<CalendarDateCellProps["cell"]> => {
      if (mode === "range") {
        const { from, to } = range;
        if (from && to && isSameDay(from, to) && isSameDay(d, from)) return "selected";
        if (from && isSameDay(d, from)) return to ? "rangeLeft" : "selected";
        if (to && isSameDay(d, to)) return "rangeRight";
        if (from && to && d > from && d < to) return "range";
      } else if (isSameDay(d, selected)) {
        return "selected";
      }
      if (!isSameMonth(d, viewMonth)) return "nextMonth";
      return "default";
    };

    const monthLabel = `${MONTH_NAMES[viewMonth.getMonth()]} ${viewMonth.getFullYear()}`;
    const yearOptions = React.useMemo(() => {
      const y = viewMonth.getFullYear();
      const years: number[] = [];
      for (let i = y - 10; i <= y + 10; i++) years.push(i);
      return years;
    }, [viewMonth]);

    const miniSelectClass =
      "h-8 w-[76px] cursor-pointer appearance-none rounded-[8px] border border-input bg-card py-1.5 pl-2 pr-7 text-sm font-medium text-foreground shadow-xs outline-none transition-colors " +
      "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20";

    return (
      <div
        ref={ref}
        data-node-id="1999:6911"
        className={cn(
          "inline-flex rounded-[14px] border border-border bg-card p-3 shadow-md",
          className
        )}
      >
        {withPresets && (
          <>
            <div className="flex w-[108px] flex-col gap-1 py-1 pl-1 pr-3">
              {presets.map((p, i) => (
                <ActionButton
                  key={i}
                  variant="neutralWeak"
                  size="small"
                  className="w-full justify-start font-medium text-xs"
                  onClick={() => selectDate(addDays(today, p.days))}
                >
                  {p.label}
                </ActionButton>
              ))}
            </div>
            <div className="mr-3 flex flex-col py-1">
              <div className="w-px flex-1 bg-border" />
            </div>
          </>
        )}

        <div className="flex w-[252px] flex-col">
          <div className="flex h-9 items-center justify-between py-0.5">
            <ActionButton
              variant="neutralWeak"
              size="small"
              aria-label="Previous month"
              onClick={() => {
                const next = addMonths(viewMonth, -1);
                setViewMonth(next);
                setFocusedDate(next);
              }}
            >
              <ChevronLeftIcon className="size-4" />
            </ActionButton>
            {monthYearControl === "inputs" ? (
              <div className="flex items-center gap-1.5">
                <span className="relative inline-flex">
                  <select
                    aria-label="Month"
                    className={miniSelectClass}
                    value={viewMonth.getMonth()}
                    onChange={(e) =>
                      setViewMonth(new Date(viewMonth.getFullYear(), Number(e.target.value), 1))
                    }
                  >
                    {MONTH_NAMES_SHORT.map((m, i) => (
                      <option key={m} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-3.5 opacity-60" />
                </span>
                <span className="relative inline-flex">
                  <select
                    aria-label="Year"
                    className={miniSelectClass}
                    value={viewMonth.getFullYear()}
                    onChange={(e) =>
                      setViewMonth(new Date(Number(e.target.value), viewMonth.getMonth(), 1))
                    }
                  >
                    {yearOptions.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-3.5 opacity-60" />
                </span>
              </div>
            ) : (
              <div aria-live="polite" className="text-sm font-semibold text-foreground">
                {monthLabel}
              </div>
            )}
            <ActionButton
              variant="neutralWeak"
              size="small"
              aria-label="Next month"
              onClick={() => {
                const next = addMonths(viewMonth, 1);
                setViewMonth(next);
                setFocusedDate(next);
              }}
            >
              <ChevronRightIcon className="size-4" />
            </ActionButton>
          </div>

          <div
            ref={gridRef}
            role="grid"
            aria-label={monthLabel}
            className="flex flex-col gap-1 mt-2"
            onKeyDown={onGridKeyDown}
          >
            <div role="row" className="flex">
              {weekdayLabels.map((w) => (
                <div
                  key={w}
                  role="columnheader"
                  className={cn(calendarDateVariants({ cell: "muted" }))}
                >
                  {w}
                </div>
              ))}
            </div>
            {weeks.map((week, wi) => (
              <div role="row" key={wi} className="flex">
                {week.map((d) => {
                  const disabled = isDateDisabled?.(d) ?? false;
                  const cell = cellType(d);
                  const isSelectedish =
                    cell === "selected" || cell === "rangeLeft" || cell === "rangeRight";
                  return (
                    <CalendarDateCell
                      key={toKey(d)}
                      role="gridcell"
                      data-date={toKey(d)}
                      cell={disabled ? "muted" : cell}
                      selectable={!disabled}
                      isToday={isSameDay(d, today)}
                      aria-selected={isSelectedish || cell === "range"}
                      aria-current={isSameDay(d, today) ? "date" : undefined}
                      aria-disabled={disabled || undefined}
                      aria-label={`${MONTH_NAMES[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`}
                      tabIndex={isSameDay(d, focusedDate) ? 0 : -1}
                      onClick={() => selectDate(d)}
                      onFocus={() => setFocusedDate(d)}
                    >
                      {d.getDate()}
                    </CalendarDateCell>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
Calendar.displayName = "Calendar";

export { Calendar, CalendarDateCell, calendarDateVariants };
