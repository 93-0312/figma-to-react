import { AspectRatio } from "../components/ui/aspect-ratio";
import type { AspectRatioProps } from "../components/ui/aspect-ratio";
import type { Story } from "../playground/types";

/** P.V UI Kit Aspect Ratio 프리셋 */
const RATIOS = [
  "16:9",
  "9:16",
  "21:9",
  "1:1",
  "4:3",
  "16:10",
  "3:2",
  "2:3",
] as const;

/** 플레이스홀더 */
function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-secondary via-accent to-primary/20">
      <span className="text-xs font-medium text-foreground">{label}</span>
    </div>
  );
}

export const aspectRatioStory: Story = {
  name: "AspectRatio",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31310",
  controls: [
    {
      type: "select",
      name: "ratio",
      label: "ratio",
      options: [...RATIOS],
      default: "16:9",
    },
    { type: "boolean", name: "mask", label: "mask (하단 페이드)", default: false },
  ],
  render: (args) => (
    <div className="w-[260px]">
      <AspectRatio
        ratio={args.ratio as AspectRatioProps["ratio"]}
        mask={Boolean(args.mask)}
      >
        <Placeholder label={String(args.ratio)} />
      </AspectRatio>
    </div>
  ),
  gallery: <AspectRatioGallery />,
};

function AspectRatioGallery() {
  return (
    <div className="flex flex-col gap-8">
      {/* Ratio 주요 프리셋 */}
      <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-4">
        {RATIOS.map((r) => (
          <AspectRatio key={r} ratio={r}>
            <Placeholder label={r} />
          </AspectRatio>
        ))}
      </div>
      {/* Mask 조합 */}
      <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-4">
        <AspectRatio ratio="16:9" mask>
          <Placeholder label="16:9 + mask" />
        </AspectRatio>
        <AspectRatio ratio="1:1" mask>
          <Placeholder label="1:1 + mask" />
        </AspectRatio>
        <AspectRatio ratio="21:9">
          <Placeholder label="21:9 파노라마" />
        </AspectRatio>
        <AspectRatio ratio="9:16" mask>
          <Placeholder label="9:16 세로 숏폼" />
        </AspectRatio>
      </div>
    </div>
  );
}
