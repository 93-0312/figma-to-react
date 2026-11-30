import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import type { TabsProps } from "../components/ui/tabs";
import { UserIcon, SettingsIcon, CheckIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

const TABS = [
  { value: "account", label: "계정", icon: <UserIcon />, count: 3 },
  { value: "security", label: "보안", icon: <SettingsIcon /> },
  { value: "notifications", label: "알림", icon: <CheckIcon />, count: 12 },
];

export const tabsStory: Story = {
  name: "Tabs",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-12386",
  controls: [
    { type: "select", name: "variant", label: "variant", options: ["default", "line"], default: "default" },
    { type: "select", name: "size", label: "size", options: ["sm", "default", "lg"], default: "default" },
  ],
  render: (args, setArg) => (
    <div className="w-[380px]">
      <Tabs
        variant={args.variant as TabsProps["variant"]}
        size={args.size as TabsProps["size"]}
        value={String(args.value ?? "account")}
        onValueChange={(v) => setArg("value", v)}
      >
        <TabsList>
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} icon={t.icon} count={t.count}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((t) => (
          <TabsContent key={t.value} value={t.value} className="p-3 border rounded-[10px] mt-2 bg-card">
            <h4 className="font-semibold text-sm mb-1">{t.label} 탭 설정</h4>
            <p className="text-xs text-muted-foreground">{t.label}에 관련된 세부 설정 및 관리 옵션입니다.</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Default (Segmented 알약 스타일) & 크기 비교
        </span>
        <div className="flex flex-col gap-4">
          <Tabs variant="default" size="sm" defaultValue="account" className="w-[340px]">
            <TabsList>
              {TABS.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Tabs variant="default" size="default" defaultValue="account" className="w-[380px]">
            <TabsList>
              {TABS.map((t) => (
                <TabsTrigger key={t.value} value={t.value} icon={t.icon} count={t.count}>{t.label}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Tabs variant="default" size="lg" defaultValue="account" className="w-[420px]">
            <TabsList>
              {TABS.map((t) => (
                <TabsTrigger key={t.value} value={t.value} icon={t.icon}>{t.label}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Line (밑줄 스타일)
        </span>
        <Tabs variant="line" defaultValue="account" className="w-[380px]">
          <TabsList>
            {TABS.map((t) => (
              <TabsTrigger key={t.value} value={t.value} count={t.count}>{t.label}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  ),
};
