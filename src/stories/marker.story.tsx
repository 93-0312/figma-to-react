import { Marker, MarkerVariant } from "../components/ui/marker";
import { InfoIcon, CheckCircleIcon, ArrowRightIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const markerStory: Story = {
  name: "Marker",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2229-15915",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "Variant",
      options: ["horizontal", "button", "spinner", "vertical"],
      default: "button",
    },
    {
      type: "text",
      name: "text",
      label: "Text",
      default: "필수 입력 항목 안내",
    },
    {
      type: "boolean",
      name: "showIcon",
      label: "Show Icon",
      default: true,
    },
  ],
  render: (args) => (
    <div className="w-[320px] p-4">
      <Marker
        variant={args.variant as MarkerVariant}
        text={String(args.text)}
        showIcon={Boolean(args.showIcon)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-8 max-w-sm">
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Marker Variants
        </h4>
        <div className="flex flex-col gap-3 rounded-lg border border-border p-4 bg-card">
          <Marker
            variant="horizontal"
            text="기본 가이드 마커"
            icon={<InfoIcon size={16} className="text-muted-foreground" />}
          />
          <Marker
            variant="button"
            text="자세히 알아보기 (클릭형)"
            icon={<CheckCircleIcon size={16} className="text-primary" />}
          />
          <Marker
            variant="spinner"
            text="동기화 처리 중..."
          />
          <Marker
            variant="button"
            text="외부 도움말 문서 이동"
            rightSlot={<ArrowRightIcon size={14} className="text-muted-foreground" />}
          />
        </div>
      </div>
    </div>
  ),
};
