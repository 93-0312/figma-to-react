import { Alert } from "../components/ui/alert";
import type { AlertProps } from "../components/ui/alert";
import { ActionButton } from "../components/ui/action-button";
import type { Story } from "../playground/types";

const TYPES: NonNullable<AlertProps["type"]>[] = [
  "neutral",
  "error",
  "success",
  "warning",
  "info",
];

export const alertStory: Story = {
  name: "Alert",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-32858",
  controls: [
    { type: "select", name: "type", label: "type", options: TYPES, default: "neutral" },
    { type: "text", name: "title", label: "title", default: "공지사항" },
    { type: "text", name: "description", label: "description", default: "새로운 버전 2.4.0이 출시되었습니다. 지금 업데이트를 확인해 보세요." },
    { type: "boolean", name: "hasAction", label: "has action", default: true },
    { type: "boolean", name: "hasClose", label: "has close", default: true },
  ],
  render: (args) => (
    <div className="w-[420px]">
      <Alert
        type={args.type as AlertProps["type"]}
        title={String(args.title)}
        description={String(args.description)}
        action={
          args.hasAction ? (
            <ActionButton size="small" variant="neutralOutline">
              자세히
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
          P.V UI Kit 상태별 알림 (Neutral / Error / Success / Warning / Info)
        </span>
        <div className="flex flex-col gap-3 max-w-lg">
          <Alert
            type="neutral"
            title="정기 점검 예정 안내"
            description="오늘 밤 02:00 ~ 04:00 사이에 서버 정기 점검이 진행됩니다."
            action={<ActionButton size="small" variant="neutralOutline">확인</ActionButton>}
            onClose={() => {}}
          />
          <Alert
            type="error"
            title="결제 처리 중 오류 발생"
            description="카드 한도 초과로 결제가 승인되지 않았습니다. 다른 결제 수단을 이용해 주세요."
            action={<ActionButton size="small" variant="criticalWeak">다시 시도</ActionButton>}
            onClose={() => {}}
          />
          <Alert
            type="success"
            title="데이터 동기화 완료"
            description="최신 34개의 파일이 성공적으로 동기화되었습니다."
            onClose={() => {}}
          />
          <Alert
            type="warning"
            title="세션 만료 예정"
            description="5분 동안 활동이 없어 자동으로 로그아웃될 예정입니다."
            action={<ActionButton size="small" variant="neutralWeak">연장하기</ActionButton>}
            onClose={() => {}}
          />
        </div>
      </div>
    </div>
  ),
};
