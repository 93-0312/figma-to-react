import { Toast } from "../components/ui/toast";
import type { ToastProps } from "../components/ui/toast";
import { ActionButton } from "../components/ui/action-button";
import type { Story } from "../playground/types";

const TYPES: NonNullable<ToastProps["type"]>[] = [
  "default",
  "success",
  "info",
  "warning",
  "error",
  "loading",
];

export const toastStory: Story = {
  name: "Toast",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2047-14610",
  controls: [
    { type: "select", name: "type", label: "type", options: TYPES, default: "success" },
    { type: "text", name: "title", label: "title", default: "프로젝트가 저장되었습니다" },
    { type: "text", name: "description", label: "description", default: "모든 변경 사항이 클라우드에 안전하게 동기화되었습니다." },
    { type: "boolean", name: "hasAction", label: "has action", default: true },
    { type: "boolean", name: "hasClose", label: "has close", default: true },
  ],
  render: (args) => (
    <div className="w-[360px]">
      <Toast
        type={args.type as ToastProps["type"]}
        title={String(args.title)}
        description={String(args.description)}
        action={
          args.hasAction ? (
            <ActionButton size="small" variant="neutralOutline">
              실행 취소
            </ActionButton>
          ) : undefined
        }
        onClose={args.hasClose ? () => {} : undefined}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          상태별 토스트 (Success / Info / Warning / Error / Loading)
        </span>
        <div className="flex flex-col gap-3 max-w-sm">
          <Toast
            type="success"
            title="업로드가 완료되었습니다"
            description="3개의 파일이 정상적으로 등록되었습니다."
            action={<ActionButton size="small" variant="neutralOutline">확인</ActionButton>}
            onClose={() => {}}
          />
          <Toast
            type="info"
            title="새로운 기능 안내"
            description="이제 여러 항목을 한 번에 선택하여 편집할 수 있습니다."
            action={<ActionButton size="small" variant="neutralWeak">자세히</ActionButton>}
            onClose={() => {}}
          />
          <Toast
            type="warning"
            title="저장 공간 부족 경고"
            description="전체 용량의 90% 이상을 사용하고 있습니다."
            onClose={() => {}}
          />
          <Toast
            type="error"
            title="네트워크 연결 실패"
            description="서버와 통신할 수 없습니다. 다시 시도해 주세요."
            action={<ActionButton size="small" variant="criticalWeak">재시도</ActionButton>}
            onClose={() => {}}
          />
          <Toast
            type="loading"
            title="데이터 내보내는 중..."
            description="잠시만 기다려 주세요. 완료 시 자동 다운로드됩니다."
          />
        </div>
      </div>
    </div>
  ),
};
