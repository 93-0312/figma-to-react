import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Badge } from "../components/ui/badge";
import type { Story } from "../playground/types";

const OPTS = [
  { value: "starter", title: "Starter", desc: "개인 및 소규모 프로젝트용 무료 요금제", badge: "Free" },
  { value: "pro", title: "Pro", desc: "고급 협업 기능과 우선 지원이 포함된 플랜", badge: "추천" },
  { value: "enterprise", title: "Enterprise", desc: "대규모 전사 배포 및 맞춤형 보안 제공", badge: "문의" },
];

export const radioGroupStory: Story = {
  name: "Radio & Radio Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-15087",
  controls: [
    { type: "boolean", name: "cardStyle", label: "card style", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "error", label: "error", default: false },
  ],
  render: (args, setArg) => (
    <div className="w-[320px]">
      <RadioGroup
        value={String(args.value ?? "pro")}
        onValueChange={(v) => setArg("value", v)}
        disabled={Boolean(args.disabled)}
      >
        {OPTS.map((o) => (
          <RadioGroupItem
            key={o.value}
            value={o.value}
            title={o.title}
            description={o.desc}
            error={Boolean(args.error)}
            cardStyle={Boolean(args.cardStyle)}
            badge={o.badge ? <Badge variant="secondary">{o.badge}</Badge> : null}
          />
        ))}
      </RadioGroup>
    </div>
  ),
  gallery: (
    <div className="flex flex-wrap gap-12">
      <div className="w-[260px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">단일 및 기본 라디오 그룹</span>
        <RadioGroup defaultValue="pro" className="mt-3">
          {OPTS.map((o) => (
            <RadioGroupItem
              key={o.value}
              value={o.value}
              title={o.title}
              description={o.desc}
            />
          ))}
        </RadioGroup>
      </div>

      <div className="w-[320px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">카드 스타일 (Rich Radio)</span>
        <RadioGroup defaultValue="pro" className="mt-3">
          {OPTS.map((o) => (
            <RadioGroupItem
              key={o.value}
              value={o.value}
              title={o.title}
              description={o.desc}
              cardStyle
              badge={o.badge ? <Badge variant="secondary">{o.badge}</Badge> : null}
            />
          ))}
        </RadioGroup>
      </div>

      <div className="w-[260px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">에러 및 비활성화</span>
        <RadioGroup defaultValue="pro" className="mt-3" disabled>
          <RadioGroupItem
            value="pro"
            title="비활성화 선택 항목"
            description="더 이상 선택을 변경할 수 없습니다."
          />
        </RadioGroup>
        <RadioGroup defaultValue="error-item" className="mt-4">
          <RadioGroupItem
            value="error-item"
            title="에러 표시 항목"
            description="필수 동의 항목을 선택해 주세요."
            error
          />
        </RadioGroup>
      </div>
    </div>
  ),
};
