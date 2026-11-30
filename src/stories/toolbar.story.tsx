import { Toolbar, ToolbarSeparator } from "../components/ui/toolbar";
import { Toggle } from "../components/ui/toggle";
import { Select } from "../components/ui/select";
import { ActionButton } from "../components/ui/action-button";
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic } from "lucide-react";
import type { Story } from "../playground/types";

const FONTS = ["Helvetica", "Arial", "Pretendard", "Georgia"].map((f) => ({
  value: f,
  label: f,
}));

export const toolbarStory: Story = {
  name: "Toolbar",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-27616",
  controls: [
    { type: "select", name: "align", label: "text align", options: ["left", "center", "right"], default: "left" },
    { type: "boolean", name: "bold", label: "bold", default: false },
    { type: "boolean", name: "italic", label: "italic", default: false },
    { type: "select", name: "font", label: "font", options: FONTS.map((f) => f.value), default: "Helvetica" },
  ],
  render: (args, setArg) => (
    <Toolbar aria-label="서식 도구 모음">
      <Toggle iconOnly aria-label="왼쪽 정렬" pressed={args.align === "left"} onPressedChange={() => setArg("align", "left")}>
        <AlignLeft className="size-4" />
      </Toggle>
      <Toggle iconOnly aria-label="가운데 정렬" pressed={args.align === "center"} onPressedChange={() => setArg("align", "center")}>
        <AlignCenter className="size-4" />
      </Toggle>
      <Toggle iconOnly aria-label="오른쪽 정렬" pressed={args.align === "right"} onPressedChange={() => setArg("align", "right")}>
        <AlignRight className="size-4" />
      </Toggle>
      <ToolbarSeparator />
      <Toggle iconOnly aria-label="굵게" pressed={Boolean(args.bold)} onPressedChange={(v) => setArg("bold", v)}>
        <Bold className="size-4" />
      </Toggle>
      <Toggle iconOnly aria-label="기울임" pressed={Boolean(args.italic)} onPressedChange={(v) => setArg("italic", v)}>
        <Italic className="size-4" />
      </Toggle>
      <ToolbarSeparator />
      <div className="w-[140px]">
        <Select options={FONTS} value={String(args.font)} onValueChange={(v) => setArg("font", v)} />
      </div>
      <ToolbarSeparator spacing={4} />
      <ActionButton variant="brandSolid" size="small">Save</ActionButton>
    </Toolbar>
  ),
  gallery: <ToolbarGallery />,
};

function ToolbarGallery() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">P.V UI Kit Button Group 예시 (Toggle ×3 | Toggle ×2 | Select | ActionButton)</span>
        <Toolbar aria-label="서식 도구 모음 (예시)">
          <Toggle iconOnly aria-label="왼쪽 정렬" defaultPressed>
            <AlignLeft className="size-4" />
          </Toggle>
          <Toggle iconOnly aria-label="가운데 정렬">
            <AlignCenter className="size-4" />
          </Toggle>
          <Toggle iconOnly aria-label="오른쪽 정렬">
            <AlignRight className="size-4" />
          </Toggle>
          <ToolbarSeparator />
          <Toggle iconOnly aria-label="굵게">
            <Bold className="size-4" />
          </Toggle>
          <Toggle iconOnly aria-label="기울임">
            <Italic className="size-4" />
          </Toggle>
          <ToolbarSeparator />
          <div className="w-[140px]">
            <Select options={FONTS} defaultValue="Helvetica" />
          </div>
          <ToolbarSeparator spacing={4} />
          <ActionButton variant="brandSolid" size="small">Save</ActionButton>
        </Toolbar>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">토글 전용 툴바</span>
        <Toolbar aria-label="정렬 도구 모음">
          <Toggle iconOnly aria-label="왼쪽 정렬">
            <AlignLeft className="size-4" />
          </Toggle>
          <Toggle iconOnly aria-label="가운데 정렬" defaultPressed>
            <AlignCenter className="size-4" />
          </Toggle>
          <Toggle iconOnly aria-label="오른쪽 정렬">
            <AlignRight className="size-4" />
          </Toggle>
        </Toolbar>
      </div>
    </div>
  );
}
