import { AlertDialog } from "../components/ui/alert-dialog";
import { ActionButton } from "../components/ui/action-button";
import type { Story } from "../playground/types";

export const alertDialogStory: Story = {
  name: "Alert Dialog",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32398",
  controls: [
    { type: "boolean", name: "destructive", label: "destructive (위험 작업)", default: true },
    { type: "boolean", name: "showIcon", label: "show icon (경고 아이콘)", default: true },
    { type: "text", name: "title", label: "title", default: "정말 삭제하시겠습니까?" },
    { type: "text", name: "description", label: "description", default: "이 작업은 되돌릴 수 없습니다. 관련된 모든 데이터가 영구 삭제됩니다." },
  ],
  render: (args, setArg) => (
    <div className="p-4">
      <ActionButton
        variant={args.destructive ? "criticalSolid" : "brandSolid"}
        onClick={() => setArg("open", true)}
      >
        {args.destructive ? "항목 삭제" : "작업 확인"}
      </ActionButton>
      <AlertDialog
        open={Boolean(args.open)}
        onOpenChange={(o) => setArg("open", o)}
        title={String(args.title)}
        description={String(args.description)}
        cancelText="취소"
        actionText={args.destructive ? "삭제" : "확인"}
        destructive={Boolean(args.destructive)}
        showIcon={Boolean(args.showIcon)}
      />
    </div>
  ),
};
