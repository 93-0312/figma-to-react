import { Avatar } from "../components/ui/avatar";
import { AvatarGroup } from "../components/ui/avatar-group";
import type { AvatarProps } from "../components/ui/avatar";
import type { Story } from "../playground/types";

const SIZES: NonNullable<AvatarProps["size"]>[] = ["sm", "default", "lg", "xl"];
const PEOPLE = ["VL", "JH", "SK", "MK", "DH"];

export const avatarStory: Story = {
  name: "Avatar & Avatar Group",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32193",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
    { type: "select", name: "shape", label: "shape", options: ["circle", "square"], default: "circle" },
    { type: "select", name: "status", label: "status", options: ["none", "online", "busy", "offline"], default: "online" },
    { type: "text", name: "fallback", label: "fallback", default: "PV" },
  ],
  render: (args) => (
    <div className="flex h-24 items-center justify-center">
      <Avatar
        size={args.size as AvatarProps["size"]}
        shape={args.shape as AvatarProps["shape"]}
        status={args.status === "none" ? undefined : (args.status as AvatarProps["status"])}
        fallback={String(args.fallback)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          단일 아바타 크기 (Small 24px / Default 32px / Large 40px)
        </span>
        <div className="flex items-center gap-4">
          <Avatar size="sm" fallback="SM" />
          <Avatar size="default" fallback="DF" />
          <Avatar size="lg" fallback="LG" />
          <Avatar size="default" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          상태 뱃지 (Online / Busy / Offline)
        </span>
        <div className="flex items-center gap-4">
          <Avatar size="default" fallback="ON" status="online" />
          <Avatar size="default" fallback="BS" status="busy" />
          <Avatar size="default" fallback="OF" status="offline" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          형태 (Circle / Square)
        </span>
        <div className="flex items-center gap-4">
          <Avatar shape="circle" fallback="CI" />
          <Avatar shape="square" fallback="SQ" />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          아바타 그룹 (Avatar Group Stack)
        </span>
        <div className="flex flex-col gap-3">
          {(["sm", "default", "lg"] as const).map((sz) => (
            <div key={sz} className="flex items-center gap-6">
              <span className="w-16 text-xs text-muted-foreground">{sz}</span>
              <AvatarGroup size={sz}>
                {PEOPLE.map((p) => (
                  <Avatar key={p} fallback={p} />
                ))}
              </AvatarGroup>
              <AvatarGroup size={sz} max={3}>
                {PEOPLE.map((p) => (
                  <Avatar key={p} fallback={p} />
                ))}
              </AvatarGroup>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
