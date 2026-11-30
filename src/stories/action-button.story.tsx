import { ActionButton, PrefixIcon, SuffixIcon } from "../components/ui/action-button";
import type { ActionButtonProps } from "../components/ui/action-button";
import type { Story } from "../playground/types";
import { ChevronIcon, PlusIcon } from "./icons";

const VARIANTS: NonNullable<ActionButtonProps["variant"]>[] = [
  "brandSolid",
  "neutralSolid",
  "neutralWeak",
  "criticalSolid",
  "criticalWeak",
  "brandOutline",
  "neutralOutline",
  "ghost",
];

const SIZES: NonNullable<ActionButtonProps["size"]>[] = [
  "xsmall",
  "small",
  "medium",
  "large",
];

export const actionButtonStory: Story = {
  name: "ActionButton",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: VARIANTS,
      default: "brandSolid",
    },
    {
      type: "select",
      name: "size",
      label: "size",
      options: SIZES,
      default: "medium",
    },
    { type: "text", name: "children", label: "label", default: "버튼" },
    { type: "boolean", name: "loading", label: "loading", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "flexGrow", label: "flexGrow", default: false },
    { type: "boolean", name: "prefixIcon", label: "<PrefixIcon>", default: false },
    { type: "boolean", name: "suffixIcon", label: "<SuffixIcon>", default: false },
  ],
  render: (args) => (
    <div className={args.flexGrow ? "w-full max-w-sm" : undefined}>
      <ActionButton
        variant={args.variant as ActionButtonProps["variant"]}
        size={args.size as ActionButtonProps["size"]}
        loading={Boolean(args.loading)}
        disabled={Boolean(args.disabled)}
        flexGrow={Boolean(args.flexGrow)}
      >
        {args.prefixIcon ? <PrefixIcon svg={<PlusIcon />} /> : null}
        {String(args.children)}
        {args.suffixIcon ? <SuffixIcon svg={<ChevronIcon />} /> : null}
      </ActionButton>
    </div>
  ),
  gallery: (
    <div className="space-y-10">
      {/* 1. Variant × Size 전체 매트릭스 */}
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Variants × Sizes
        </h4>
        <div className="space-y-4">
          {VARIANTS.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-3">
              <span className="w-32 shrink-0 font-mono text-xs text-muted-foreground">
                {variant}
              </span>
              {SIZES.map((size) => (
                <ActionButton key={size} variant={variant} size={size}>
                  버튼
                </ActionButton>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. PrefixIcon & SuffixIcon 합성 패턴 */}
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Icon Slots (&lt;PrefixIcon&gt;, &lt;SuffixIcon&gt;)
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <ActionButton variant="brandSolid" size="medium">
            <PrefixIcon svg={<PlusIcon />} />
            버튼
          </ActionButton>
          <ActionButton variant="neutralWeak" size="medium">
            다음
            <SuffixIcon svg={<ChevronIcon />} />
          </ActionButton>
          <ActionButton variant="brandOutline" size="small">
            <PrefixIcon svg={<PlusIcon />} />
            추가
          </ActionButton>
          <ActionButton variant="criticalSolid" size="medium">
            삭제
          </ActionButton>
        </div>
      </div>

      {/* 3. Loading States */}
      <div>
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Loading
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <ActionButton variant="brandSolid" size="small" loading>
            처리 중
          </ActionButton>
          <ActionButton variant="brandSolid" size="medium" loading>
            저장 중
          </ActionButton>
          <ActionButton variant="neutralWeak" size="medium" loading>
            불러오는 중
          </ActionButton>
          <ActionButton variant="criticalSolid" size="medium" loading>
            삭제 중
          </ActionButton>
        </div>
      </div>

      {/* 4. FlexGrow (Full Width) */}
      <div className="max-w-md">
        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Full Width (flexGrow)
        </h4>
        <ActionButton variant="brandSolid" size="large" flexGrow>
          확인
        </ActionButton>
      </div>
    </div>
  ),
};
