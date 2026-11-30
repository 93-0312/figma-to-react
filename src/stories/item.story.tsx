import { Item, ItemSize, ItemVariant, ItemInteraction } from "../components/ui/item";
import { Avatar } from "../components/ui/avatar";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { ChevronRightIcon, SettingsIcon, UserIcon, InfoIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const itemStory: Story = {
  name: "Item",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-10146",
  controls: [
    {
      type: "select",
      name: "size",
      label: "Size",
      options: ["default", "small", "xsmall"],
      default: "default",
    },
    {
      type: "select",
      name: "variant",
      label: "Variant",
      options: ["default", "outline", "muted"],
      default: "outline",
    },
    {
      type: "select",
      name: "interaction",
      label: "Interaction",
      options: ["none", "default"],
      default: "default",
    },
    {
      type: "text",
      name: "title",
      label: "Title",
      default: "알림 수신 설정",
    },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "중요 업데이트 및 공지사항을 푸시 알림으로 수신합니다.",
    },
    {
      type: "boolean",
      name: "disabled",
      label: "Disabled",
      default: false,
    },
  ],
  render: (args) => (
    <div className="w-[420px] p-4">
      <Item
        size={args.size as ItemSize}
        variant={args.variant as ItemVariant}
        interaction={args.interaction as ItemInteraction}
        disabled={Boolean(args.disabled)}
        title={String(args.title)}
        description={String(args.description)}
        leftSlot={
          <div className="flex size-9 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
            <SettingsIcon size={18} />
          </div>
        }
        rightSlot={<Switch defaultChecked />}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-10">
      {/* 1. Variants */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Variants (Outline, Muted, Default)
        </h4>
        <div className="flex flex-col gap-3 max-w-md">
          <Item
            variant="outline"
            title="보안 2단계 인증"
            description="로그인 시 인증번호 추가 확인"
            leftSlot={<InfoIcon size={18} className="text-primary" />}
            rightSlot={<Badge variant="secondary">설정됨</Badge>}
          />
          <Item
            variant="muted"
            title="프로필 계정 연동"
            description="Google 계정으로 로그인 중"
            leftSlot={<Avatar size="sm" fallback="PV" />}
            rightSlot={<ChevronRightIcon size={16} className="text-muted-foreground" />}
          />
          <Item
            variant="default"
            title="다크 모드 자동 전환"
            description="기기 설정에 맞추어 테마 적용"
            leftSlot={<SettingsIcon size={18} className="text-muted-foreground" />}
            rightSlot={<Switch />}
          />
        </div>
      </div>

      {/* 2. Sizes */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Sizes (Default, Small, Extra Small)
        </h4>
        <div className="flex flex-col gap-3 max-w-md">
          <Item
            size="default"
            variant="outline"
            title="Default Size (min-h-16)"
            description="표준 리스트 아이템 높이 및 여백"
            leftSlot={<UserIcon size={20} />}
            rightSlot={<ChevronRightIcon size={16} />}
          />
          <Item
            size="small"
            variant="outline"
            title="Small Size (min-h-14)"
            description="조밀한 메뉴나 사이드바용"
            leftSlot={<UserIcon size={16} />}
            rightSlot={<ChevronRightIcon size={14} />}
          />
          <Item
            size="xsmall"
            variant="outline"
            title="Extra Small Size (min-h-12)"
            description="콤팩트 드롭다운 아이템"
            leftSlot={<UserIcon size={14} />}
            rightSlot={<ChevronRightIcon size={12} />}
          />
        </div>
      </div>
    </div>
  ),
};
