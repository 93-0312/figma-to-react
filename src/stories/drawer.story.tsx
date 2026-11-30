import { Drawer, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter } from "../components/ui/drawer";
import { ActionButton } from "../components/ui/action-button";
import type { SheetContentProps } from "../components/ui/sheet";
import type { Story } from "../playground/types";

const SIDES: NonNullable<SheetContentProps["side"]>[] = ["bottom", "top", "left", "right"];

export const drawerStory: Story = {
  name: "Drawer",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1962-14345",
  controls: [
    { type: "select", name: "side", label: "side", options: SIDES, default: "bottom" },
  ],
  render: (args, setArg) => (
    <>
      <ActionButton variant="neutralOutline" onClick={() => setArg("open", true)}>
        드로어 열기
      </ActionButton>
      <Drawer
        open={Boolean(args.open)}
        onOpenChange={(o) => setArg("open", o)}
        side={args.side as SheetContentProps["side"]}
      >
        <DrawerHeader>
          <DrawerTitle>드로어 제목</DrawerTitle>
          <DrawerDescription>P.V UI Kit 바텀 드로어 패널입니다.</DrawerDescription>
        </DrawerHeader>
        <div className="px-6 py-4 text-sm text-foreground">
          상단 드래그 핸들과 SEED 200ms cubic-bezier 모션을 지원합니다.
        </div>
        <DrawerFooter>
          <ActionButton variant="neutralWeak" onClick={() => setArg("open", false)}>
            닫기
          </ActionButton>
          <ActionButton variant="brandSolid" onClick={() => setArg("open", false)}>
            확인
          </ActionButton>
        </DrawerFooter>
      </Drawer>
    </>
  ),
};
