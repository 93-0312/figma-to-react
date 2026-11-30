import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardSection,
} from "../components/ui/card";
import { ActionButton } from "../components/ui/action-button";
import { Input } from "../components/ui/input";
import { InfoIcon, CheckIcon } from "../components/ui/icons";
import type { Story } from "../playground/types";

export const cardStory: Story = {
  name: "Card",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-27107",
  controls: [
    { type: "text", name: "title", label: "title", default: "팀 워크스페이스 생성" },
    { type: "text", name: "description", label: "description", default: "새로운 프로젝트를 위한 팀 공간을 설정합니다." },
    { type: "boolean", name: "hasSection", label: "하단 섹션 배경", default: true },
  ],
  render: (args) => (
    <div className="w-[380px]">
      <Card>
        <CardHeader>
          <CardTitle>{String(args.title)}</CardTitle>
          <CardDescription>{String(args.description)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground">워크스페이스 이름</label>
            <Input placeholder="예: 디자인 시스템 팀" />
          </div>
        </CardContent>
        {args.hasSection && (
          <CardSection background>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <InfoIcon className="size-3.5 shrink-0" />
              <span>생성 후 팀원을 언제든 초대할 수 있습니다.</span>
            </div>
          </CardSection>
        )}
        <CardFooter className="justify-end gap-2 border-t border-border pt-3">
          <ActionButton size="small" variant="neutralOutline">취소</ActionButton>
          <ActionButton size="small" variant="brandSolid">
            <CheckIcon className="size-4" />
            <span>만들기</span>
          </ActionButton>
        </CardFooter>
      </Card>
    </div>
  ),
  gallery: (
    <div className="flex flex-wrap items-start gap-8">
      <div className="w-[360px]">
        <Card>
          <CardHeader>
            <CardTitle>구독 요금제 관리</CardTitle>
            <CardDescription>현재 Pro 플랜을 구독 중입니다.</CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            다음 결제 예정일은 2026년 12월 15일이며, 등록된 카드로 자동 갱신됩니다.
          </CardContent>
          <CardSection background>
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">월 29,000원 결제 중</span>
              <ActionButton size="small" variant="neutralWeak">플랜 변경</ActionButton>
            </div>
          </CardSection>
        </Card>
      </div>

      <div className="w-[320px]">
        <Card>
          <CardHeader>
            <CardTitle>보안 알림 설정</CardTitle>
            <CardDescription>의심스러운 로그인 시 즉시 푸시 알림을 전송합니다.</CardDescription>
          </CardHeader>
          <CardFooter className="justify-between pt-0">
            <span className="text-xs text-muted-foreground">2단계 인증 활성화됨</span>
            <ActionButton size="small" variant="neutralOutline">설정</ActionButton>
          </CardFooter>
        </Card>
      </div>
    </div>
  ),
};
