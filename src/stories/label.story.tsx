import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import type { Story } from "../playground/types";

export const labelStory: Story = {
  name: "Label",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-18500",
  controls: [
    { type: "text", name: "text", label: "text", default: "Label" },
    { type: "select", name: "weight", label: "weight", options: ["medium", "normal"], default: "medium" },
    { type: "select", name: "state", label: "state", options: ["default", "error"], default: "default" },
    { type: "boolean", name: "withInput", label: "연결된 Input 보기", default: true },
  ],
  render: (args) => (
    <div className="flex w-[260px] flex-col gap-2">
      <Label
        htmlFor="label-demo"
        weight={args.weight as "medium" | "normal"}
        state={args.state as "default" | "error"}
      >
        {String(args.text)}
      </Label>
      {args.withInput && <Input id="label-demo" placeholder="값을 입력하세요..." />}
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-6">
        <Label weight="medium">Medium Label (기본)</Label>
        <Label weight="normal">Normal Label</Label>
        <Label state="error">Error State Label</Label>
      </div>
      <div className="flex items-center gap-6">
        <Label className="text-muted-foreground">Muted Label</Label>
        <Label className="opacity-50">Disabled-like Label</Label>
      </div>
    </div>
  ),
};
