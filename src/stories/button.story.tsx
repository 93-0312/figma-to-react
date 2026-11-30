import { Button } from "../components/ui/button";
import type { ButtonProps } from "../components/ui/button";
import type { Story } from "../playground/types";
import { ChevronIcon, PlusIcon } from "./icons";

const VARIANTS: NonNullable<ButtonProps["variant"]>[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const SIZES: NonNullable<ButtonProps["size"]>[] = ["xs", "sm", "default", "lg"];

export const buttonStory: Story = {
  name: "Button",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-29720",
  controls: [
    { type: "select", name: "variant", label: "variant", options: VARIANTS, default: "primary" },
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "text", name: "children", label: "label", default: "Label" },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
    { type: "boolean", name: "loading", label: "loading (spinner)", default: false },
    { type: "boolean", name: "icon", label: "left icon", default: false },
    { type: "boolean", name: "rightIcon", label: "right icon", default: false },
    { type: "boolean", name: "pill", label: "pill (rounded-full)", default: false },
  ],
  render: (args) => (
    <Button
      variant={args.variant as ButtonProps["variant"]}
      size={args.size as ButtonProps["size"]}
      disabled={Boolean(args.disabled)}
      invalid={Boolean(args.invalid)}
      loading={Boolean(args.loading)}
      pill={Boolean(args.pill)}
      icon={args.icon ? <PlusIcon /> : undefined}
      rightIcon={args.rightIcon ? <ChevronIcon /> : undefined}
    >
      {String(args.children) || undefined}
    </Button>
  ),
  gallery: (
    <div className="space-y-8">
      {/* 1. 기본 매트릭스 (Variant × Size) */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Default State (Size × Variant)
        </h4>
        <div className="space-y-3">
          {VARIANTS.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-3">
              <span className="w-28 shrink-0 text-xs font-mono text-muted-foreground">{variant}</span>
              {SIZES.map((size) => (
                <Button key={size} variant={variant} size={size}>
                  Label
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. 아이콘 & 스피너 상태 */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icons & Loading (with Left/Right Icon & Spinner)
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" icon={<PlusIcon />}>With Left Icon</Button>
          <Button variant="primary" rightIcon={<ChevronIcon />}>With Right Icon</Button>
          <Button variant="primary" loading>Loading...</Button>
          <Button variant="secondary" loading>Loading...</Button>
          <Button variant="outline" loading>Loading...</Button>
        </div>
      </div>

      {/* 3. States (Disabled, Invalid) */}
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Special States (Disabled & Invalid)
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" disabled>Primary Disabled</Button>
          <Button variant="secondary" disabled>Secondary Disabled</Button>
          <Button variant="outline" disabled>Outline Disabled</Button>
          <Button variant="primary" invalid>Primary Invalid</Button>
          <Button variant="secondary" invalid>Secondary Invalid</Button>
          <Button variant="outline" invalid>Outline Invalid</Button>
        </div>
      </div>
    </div>
  ),
};
