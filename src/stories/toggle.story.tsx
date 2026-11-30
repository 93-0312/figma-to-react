import * as React from "react";
import { Toggle } from "../components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import type { ToggleProps } from "../components/ui/toggle";
import type { Story } from "../playground/types";
import { PlusIcon } from "./icons";

const VARIANTS: NonNullable<ToggleProps["variant"]>[] = ["default", "outline"];
const SIZES: NonNullable<ToggleProps["size"]>[] = ["sm", "md", "lg"];
const ITEMS = ["Left", "Center", "Right"];

export const toggleStory: Story = {
  name: "Toggle & Toggle Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-10837",
  controls: [
    { type: "select", name: "variant", label: "variant", options: VARIANTS, default: "default" },
    { type: "select", name: "size", label: "size", options: SIZES, default: "md" },
    { type: "boolean", name: "iconOnly", label: "icon only", default: false },
    { type: "boolean", name: "pressed", label: "pressed", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "text", name: "label", label: "label", default: "Label" },
  ],
  render: (args, setArg) => (
    <div className="p-4">
      <Toggle
        variant={args.variant as ToggleProps["variant"]}
        size={args.size as ToggleProps["size"]}
        iconOnly={Boolean(args.iconOnly)}
        pressed={Boolean(args.pressed)}
        onPressedChange={(v) => setArg("pressed", v)}
        disabled={Boolean(args.disabled)}
      >
        {args.iconOnly ? <PlusIcon /> : String(args.label)}
      </Toggle>
    </div>
  ),
  gallery: <ToggleCombinedGallery />,
};

function ToggleCombinedGallery() {
  const [single, setSingle] = React.useState("Left");
  const [multi, setMulti] = React.useState<string[]>(["Left", "Right"]);

  return (
    <div className="flex max-w-[500px] flex-col gap-8 p-2">
      {/* 단일 토글 버튼 */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          단일 토글 (Single Toggle)
        </span>
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-2">
            <span className="text-xs text-muted-foreground">variant: {variant}</span>
            <div className="flex flex-wrap items-center gap-3">
              {(
                [
                  { label: "Default", props: {} },
                  { label: "Pressed", props: { defaultPressed: true } },
                  { label: "Disabled", props: { disabled: true } },
                ] as const
              ).map((s) => (
                <Toggle key={s.label} variant={variant} {...s.props}>
                  {s.label}
                </Toggle>
              ))}
              {SIZES.map((sz) => (
                <Toggle key={sz} variant={variant} size={sz} iconOnly aria-label="추가">
                  <PlusIcon />
                </Toggle>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 토글 그룹 */}
      <div className="flex flex-col gap-4 border-t border-border pt-6">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          연결형 토글 그룹 (Toggle Group)
        </span>
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-2">
            <span className="text-xs text-muted-foreground">variant: {variant}</span>
            <div className="flex flex-wrap items-start gap-4">
              {SIZES.map((sz) => (
                <ToggleGroup
                  key={sz}
                  type="single"
                  variant={variant}
                  size={sz}
                  value={single}
                  onValueChange={(v) => v && setSingle(v)}
                >
                  {ITEMS.map((v) => (
                    <ToggleGroupItem key={v} value={v}>
                      {v}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-2 pt-2">
          <span className="text-xs text-muted-foreground">Multiple (세로 정렬)</span>
          <ToggleGroup
            type="multiple"
            variant="outline"
            orientation="vertical"
            value={multi}
            onValueChange={setMulti}
            className="w-fit"
          >
            {ITEMS.map((v) => (
              <ToggleGroupItem key={v} value={v}>
                {v}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>
    </div>
  );
}
