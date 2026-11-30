import * as React from "react";
import {
  Calendar,
  CalendarDateCell,
} from "../components/ui/calendar";
import type { DateRange } from "../components/ui/calendar";
import type { Story } from "../playground/types";

// Figma 렌더와 동일한 기준 장면: 2026-03, 오늘/선택 = 3/18
const FIGMA_TODAY = new Date(2026, 2, 18);

export const calendarStory: Story = {
  name: "Calendar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-6911",
  controls: [
    { type: "boolean", name: "withPresets", label: "WithPresets", default: true },
    {
      type: "select",
      name: "monthYearControl",
      label: "MiddleElement Type",
      options: ["string", "inputs"],
      default: "string",
    },
    { type: "select", name: "mode", label: "mode", options: ["single", "range"], default: "single" },
  ],
  render: (args) => (
    <CalendarDemo
      withPresets={Boolean(args.withPresets)}
      monthYearControl={args.monthYearControl as "string" | "inputs"}
      mode={args.mode as "single" | "range"}
    />
  ),
  gallery: <CalendarGallery />,
};

function CalendarDemo({
  withPresets,
  monthYearControl,
  mode,
}: {
  withPresets: boolean;
  monthYearControl: "string" | "inputs";
  mode: "single" | "range";
}) {
  const [singleDate, setSingleDate] = React.useState<Date | null>(FIGMA_TODAY);
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 2, 10),
    to: new Date(2026, 2, 18),
  });

  return (
    <div className="flex justify-center p-4">
      {mode === "range" ? (
        <Calendar
          mode="range"
          rangeValue={range}
          onRangeChange={setRange}
          withPresets={withPresets}
          monthYearControl={monthYearControl}
          today={FIGMA_TODAY}
        />
      ) : (
        <Calendar
          mode="single"
          value={singleDate}
          onValueChange={setSingleDate}
          withPresets={withPresets}
          monthYearControl={monthYearControl}
          today={FIGMA_TODAY}
        />
      )}
    </div>
  );
}

function CalendarGallery() {
  return (
    <div className="flex flex-col gap-8">
      {/* Figma WithPresets × monthYearControl */}
      <div className="flex flex-wrap gap-8">
        <div>
          <span className="mb-2 block text-xs text-muted-foreground">
            WithPresets=True · Control=String (Figma 기본)
          </span>
          <Calendar
            defaultValue={FIGMA_TODAY}
            today={FIGMA_TODAY}
            withPresets
            monthYearControl="string"
          />
        </div>
        <div>
          <span className="mb-2 block text-xs text-muted-foreground">
            WithPresets=False · Control=Inputs (월/년 셀렉트)
          </span>
          <Calendar
            defaultValue={FIGMA_TODAY}
            today={FIGMA_TODAY}
            withPresets={false}
            monthYearControl="inputs"
          />
        </div>
        <div>
          <span className="mb-2 block text-xs text-muted-foreground">
            Range 선택 (3/10 ~ 3/18)
          </span>
          <Calendar
            mode="range"
            defaultRangeValue={{
              from: new Date(2026, 2, 10),
              to: new Date(2026, 2, 18),
            }}
            today={FIGMA_TODAY}
            withPresets
          />
        </div>
      </div>

      {/* .CalendarDate variant 전수 시각화 */}
      <div>
        <span className="mb-2 block text-xs text-muted-foreground">
          .CalendarDate 8개 Type (셀 단독)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDateCell cell="default">18</CalendarDateCell>
          <CalendarDateCell cell="default" isToday>
            18
          </CalendarDateCell>
          <CalendarDateCell cell="muted" selectable={false}>
            Su
          </CalendarDateCell>
          <CalendarDateCell cell="hover">18</CalendarDateCell>
          <CalendarDateCell cell="selected">18</CalendarDateCell>
          <CalendarDateCell cell="rangeLeft">10</CalendarDateCell>
          <CalendarDateCell cell="range">14</CalendarDateCell>
          <CalendarDateCell cell="rangeRight">18</CalendarDateCell>
          <CalendarDateCell cell="nextMonth">1</CalendarDateCell>
        </div>
      </div>
    </div>
  );
}
