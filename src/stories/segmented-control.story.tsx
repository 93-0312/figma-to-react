import { SegmentedControl } from "../components/ui/segmented-control";
import type { SegmentedControlProps } from "../components/ui/segmented-control";
import type { Story } from "../playground/types";

const STYLES: NonNullable<SegmentedControlProps["segStyle"]>[] = ["regular", "rounded", "sharp"];
const SIZES: NonNullable<SegmentedControlProps["size"]>[] = ["sm", "default", "lg"];
const OPTS = [
  { value: "day", label: "일간" },
  { value: "week", label: "주간" },
  { value: "month", label: "월간" },
];

export const segmentedControlStory: Story = {
  name: "Segmented Control",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-12386",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "select", name: "segStyle", label: "style", options: STYLES, default: "regular" },
  ],
  render: (args, setArg) => (
    <div className="w-[320px]">
      <SegmentedControl
        options={OPTS}
        size={args.size as SegmentedControlProps["size"]}
        segStyle={args.segStyle as SegmentedControlProps["segStyle"]}
        value={String(args.value ?? "week")}
        onValueChange={(v) => setArg("value", v)}
      />
    </div>
  ),
  gallery: (
    <div className="flex w-[320px] flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground">Sizes</span>
        {SIZES.map((sz) => (
          <div key={sz} className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{sz}</span>
            <SegmentedControl options={OPTS} size={sz} defaultValue="week" />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-muted-foreground">Styles</span>
        {STYLES.map((s) => (
          <div key={s} className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{s}</span>
            <SegmentedControl options={OPTS} segStyle={s} defaultValue="week" />
          </div>
        ))}
      </div>
    </div>
  ),
};
