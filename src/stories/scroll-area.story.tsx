import { ScrollArea } from "../components/ui/scroll-area";
import type { Story } from "../playground/types";

const ITEMS = Array.from({ length: 20 }, (_, i) => `목록 아이템 ${i + 1}`);

export const scrollAreaStory: Story = {
  name: "Scroll Area",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14936",
  controls: [
    { type: "boolean", name: "bordered", label: "bordered", default: true },
    {
      type: "select",
      name: "orientation",
      label: "orientation",
      options: ["vertical", "horizontal", "both"],
      default: "vertical",
    },
  ],
  render: (args) => (
    <ScrollArea
      bordered={Boolean(args.bordered)}
      orientation={args.orientation as "vertical" | "horizontal" | "both"}
      className="h-[200px] w-[280px]"
    >
      <div className="flex flex-col gap-2 text-sm text-foreground">
        {ITEMS.map((it) => (
          <div key={it} className="rounded-[6px] px-2 py-1.5 hover:bg-secondary/60 transition-colors">
            {it}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
  gallery: (
    <div className="flex flex-wrap gap-6">
      <ScrollArea className="h-[180px] w-[260px]">
        <div className="flex flex-col gap-1.5 text-sm text-foreground">
          {ITEMS.map((it) => (
            <span key={it}>{it}</span>
          ))}
        </div>
      </ScrollArea>

      <ScrollArea bordered={false} className="h-[180px] w-[260px] bg-secondary/30 rounded-[10px] p-3">
        <div className="flex flex-col gap-1.5 text-sm text-foreground">
          {ITEMS.slice(0, 10).map((it) => (
            <span key={it}>{it}</span>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
};
