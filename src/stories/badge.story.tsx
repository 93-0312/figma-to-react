import { Badge } from "../components/ui/badge";
import type { BadgeProps } from "../components/ui/badge";
import type { Story } from "../playground/types";
import { CheckIcon, PlusIcon, ArrowRightIcon } from "../components/ui/icons";

const VARIANTS: NonNullable<BadgeProps["variant"]>[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
];

const SIZES: NonNullable<BadgeProps["size"]>[] = ["sm", "default", "lg"];

export const badgeStory: Story = {
  name: "Badge",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-31170",
  controls: [
    { type: "select", name: "variant", label: "variant", options: VARIANTS, default: "primary" },
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "boolean", name: "loading", label: "loading", default: false },
    { type: "text", name: "label", label: "label", default: "Badge" },
  ],
  render: (args) => (
    <Badge
      variant={args.variant as BadgeProps["variant"]}
      size={args.size as BadgeProps["size"]}
      loading={Boolean(args.loading)}
    >
      {String(args.label)}
    </Badge>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          P.V UI Kit 공식 5종 Variant
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {VARIANTS.map((v) => (
            <Badge key={v} variant={v}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          아이콘 및 로딩 슬롯
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="primary" leftIcon={<CheckIcon />}>
            완료됨
          </Badge>
          <Badge variant="secondary" leftIcon={<PlusIcon />}>
            새 항목
          </Badge>
          <Badge variant="outline" rightIcon={<ArrowRightIcon />}>
            자세히 보기
          </Badge>
          <Badge variant="destructive" loading>
            처리 중
          </Badge>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          크기 변형 (Small / Default / Large)
        </span>
        <div className="flex items-center gap-3">
          <Badge size="sm" variant="secondary">Small 18px</Badge>
          <Badge size="default" variant="secondary">Default 20px</Badge>
          <Badge size="lg" variant="secondary">Large 24px</Badge>
        </div>
      </div>
    </div>
  ),
};
