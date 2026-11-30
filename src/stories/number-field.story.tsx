import { NumberField } from "../components/ui/number-field";
import type { NumberFieldProps } from "../components/ui/number-field";
import type { Story } from "../playground/types";

const SIZES: NonNullable<NumberFieldProps["size"]>[] = ["xs", "sm", "default", "lg"];

export const numberFieldStory: Story = {
  name: "Number Field",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18886",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
  ],
  render: (args, setArg) => (
    <div className="w-[200px]">
      <NumberField
        size={args.size as NumberFieldProps["size"]}
        disabled={Boolean(args.disabled)}
        min={0}
        max={10}
        value={Number(args.value ?? 3)}
        onValueChange={(v) => setArg("value", String(v))}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-4">
      {SIZES.map((sz) => (
        <div key={sz} className="flex items-center gap-4">
          <span className="w-16 text-xs font-medium text-muted-foreground">{sz}</span>
          <div className="w-[200px]">
            <NumberField size={sz} defaultValue={3} min={0} max={10} />
          </div>
        </div>
      ))}
      <div className="flex items-center gap-4">
        <span className="w-16 text-xs font-medium text-muted-foreground">Disabled</span>
        <div className="w-[200px]">
          <NumberField disabled defaultValue={5} min={0} max={10} />
        </div>
      </div>
    </div>
  ),
};
