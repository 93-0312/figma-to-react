import { ActionButton } from "../components/ui/action-button";
import { Empty } from "../components/ui/empty";
import type { Story } from "../playground/types";
import { PlusIcon, SearchIcon } from "../components/ui/icons";

export const emptyStory: Story = {
  name: "Empty",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-15672",
  controls: [
    {
      type: "select",
      name: "variant",
      label: "variant",
      options: ["default", "outline", "background", "dashed"],
      default: "default",
    },
    { type: "text", name: "title", label: "title", default: "데이터가 없습니다" },
    { type: "text", name: "description", label: "description", default: "새로운 항목을 추가해 보세요." },
    { type: "boolean", name: "showDescription", label: "showDescription", default: true },
    { type: "boolean", name: "showButtons", label: "showButtons", default: true },
    { type: "boolean", name: "showPrimaryButton", label: "primary 버튼", default: true },
    { type: "boolean", name: "showSecondaryButton", label: "secondary 버튼", default: true },
  ],
  render: (args) => (
    <Empty
      variant={args.variant as "default" | "outline" | "background" | "dashed"}
      title={String(args.title)}
      description={String(args.description)}
      showDescription={Boolean(args.showDescription)}
      showButtons={Boolean(args.showButtons)}
    >
      {args.showPrimaryButton ? (
        <ActionButton variant="brandSolid" size="small">
          새로 만들기
        </ActionButton>
      ) : null}
      {args.showSecondaryButton ? (
        <ActionButton variant="neutralOutline" size="small">
          자세히 보기
        </ActionButton>
      ) : null}
    </Empty>
  ),
  gallery: <EmptyGallery />,
};

function EmptyGallery() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* 4종 Variant */}
      <Empty
        variant="default"
        title="기본 (Default)"
        description="투명한 배경의 빈 상태 화면입니다."
      >
        <ActionButton variant="brandSolid" size="small">
          생성하기
        </ActionButton>
      </Empty>

      <Empty
        variant="outline"
        title="외곽선 (Outline)"
        description="실선 테두리 카드 형태입니다."
      >
        <ActionButton variant="brandSolid" size="small">
          생성하기
        </ActionButton>
      </Empty>

      <Empty
        variant="background"
        title="배경 (Background)"
        description="연한 회색 배경이 채워진 형태입니다."
      >
        <ActionButton variant="brandSolid" size="small">
          생성하기
        </ActionButton>
      </Empty>

      <Empty
        variant="dashed"
        icon={<SearchIcon className="size-6 text-muted-foreground" />}
        title="점선 (Dashed)"
        description="드래그 앤 드롭 또는 파일 업로드 유도에 적합합니다."
      >
        <ActionButton variant="neutralOutline" size="small">
          <PlusIcon className="size-4" />
          파일 업로드
        </ActionButton>
      </Empty>
    </div>
  );
}
