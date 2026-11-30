import { Switch } from "../components/ui/switch";
import type { SwitchProps } from "../components/ui/switch";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SwitchProps["size"]>[] = ["small", "default", "lg"];

export const switchStory: Story = {
  name: "Switch",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-13000",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "boolean", name: "checked", label: "checked", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "text", name: "label", label: "label", default: "알림 수신 동의" },
    { type: "text", name: "description", label: "description", default: "주요 업데이트 알림을 실시간으로 전달받습니다." },
  ],
  render: (args, setArg) => (
    <Switch
      size={args.size as SwitchProps["size"]}
      checked={Boolean(args.checked)}
      onCheckedChange={(v) => setArg("checked", v)}
      disabled={Boolean(args.disabled)}
      label={args.label ? String(args.label) : undefined}
      description={args.description ? String(args.description) : undefined}
    />
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">단독 스위치 규격</span>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-16 text-xs text-muted-foreground">Small (24×14)</span>
            <Switch size="small" />
            <Switch size="small" defaultChecked />
            <Switch size="small" defaultChecked disabled />
            <Switch size="small" disabled />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-16 text-xs text-muted-foreground">Default (32×18)</span>
            <Switch size="default" />
            <Switch size="default" defaultChecked />
            <Switch size="default" defaultChecked disabled />
            <Switch size="default" disabled />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">라벨 및 설명 결합</span>
        <div className="flex flex-col gap-4 max-w-sm">
          <Switch
            label="자동 로그인"
            description="다음 방문 시 별도 인증 없이 바로 시작합니다."
            defaultChecked
          />
          <Switch
            label="마케팅 정보 수신"
            description="새로운 혜택과 프로모션 정보를 받아봅니다."
          />
          <Switch
            label="비활성화 설정"
            description="관리자 권한이 없어 변경할 수 없습니다."
            disabled
            defaultChecked
          />
        </div>
      </div>
    </div>
  ),
};
