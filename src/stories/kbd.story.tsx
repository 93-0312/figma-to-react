import type * as React from "react";
import { Kbd } from "../components/ui/kbd";
import { ReturnIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const kbdStory: Story = {
  name: "Kbd",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2255-18110",
  controls: [
    { type: "text", name: "label", label: "label", default: "K" },
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: ["default", "alt", "ghost"],
      default: "default",
    },
    { type: "boolean", name: "isIcon", label: "isIcon (아이콘 콘텐츠)", default: false },
  ],
  render: (args) => (
    <Kbd
      variant={args.variant as "default" | "alt" | "ghost"}
      isIcon={Boolean(args.isIcon)}
    >
      {args.isIcon ? <ReturnIcon className="size-3" /> : String(args.label)}
    </Kbd>
  ),
  gallery: <KbdGallery />,
};

function KbdGallery() {
  return (
    <div className="flex flex-col gap-6">
      {/* P.V UI Kit variant 매트릭스 */}
      <div className="flex items-center gap-6">
        <Labeled label="Default (bg-secondary)">
          <Kbd variant="default">K</Kbd>
        </Labeled>
        <Labeled label="Alt / Keycap (border + shadow)">
          <Kbd variant="alt">K</Kbd>
        </Labeled>
        <Labeled label="Default + icon">
          <Kbd variant="default" isIcon>
            <ReturnIcon className="size-3" />
          </Kbd>
        </Labeled>
        <Labeled label="Alt + icon">
          <Kbd variant="alt" isIcon>
            <ReturnIcon className="size-3" />
          </Kbd>
        </Labeled>
        <Labeled label="Ghost">
          <Kbd variant="ghost">ESC</Kbd>
        </Labeled>
      </div>
      {/* 조합 사용 예 */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-0.5">
          <Kbd variant="alt">⌘</Kbd>
          <Kbd variant="alt">K</Kbd>
        </span>
        <span className="inline-flex items-center gap-0.5">
          <Kbd variant="alt">Ctrl</Kbd>
          <Kbd variant="alt">Shift</Kbd>
          <Kbd variant="alt">P</Kbd>
        </span>
        <span className="inline-flex items-center gap-1">
          실행
          <Kbd variant="default" isIcon>
            <ReturnIcon className="size-3" />
          </Kbd>
        </span>
      </div>
    </div>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
