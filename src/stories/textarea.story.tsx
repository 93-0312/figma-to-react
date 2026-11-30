import { Textarea } from "../components/ui/textarea";
import type { TextareaProps } from "../components/ui/textarea";
import type { Story } from "../playground/types";

const SIZES: NonNullable<TextareaProps["size"]>[] = ["sm", "md", "lg"];

export const textareaStory: Story = {
  name: "Textarea",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-11724",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "md" },
    { type: "text", name: "placeholder", label: "placeholder", default: "상세 내용을 입력해 주세요 (최소 10자 이상)" },
    { type: "boolean", name: "error", label: "error", default: false },
    { type: "boolean", name: "disabled", label: "disabled", default: false },
    { type: "boolean", name: "resizable", label: "resizable", default: true },
  ],
  render: (args) => (
    <div className="w-[320px]">
      <Textarea
        size={args.size as TextareaProps["size"]}
        placeholder={String(args.placeholder)}
        error={Boolean(args.error)}
        disabled={Boolean(args.disabled)}
        resizable={Boolean(args.resizable)}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-8">
        <div className="w-[280px] flex flex-col gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Default (기본)</span>
          <Textarea placeholder="의견이나 문의 사항을 작성해 주세요." defaultValue="정상 입력 텍스트 예시입니다." />
        </div>

        <div className="w-[280px] flex flex-col gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Error (에러 상태)</span>
          <Textarea placeholder="내용을 입력하세요" defaultValue="글자 수가 초과되었습니다." error />
        </div>

        <div className="w-[280px] flex flex-col gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Disabled (비활성화)</span>
          <Textarea placeholder="수정 불가능한 필드입니다." disabled defaultValue="비활성화된 텍스트 영역입니다." />
        </div>
      </div>

      <div className="flex flex-col gap-2 max-w-md">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">크기 비교 (Small / Medium / Large)</span>
        <div className="flex flex-col gap-3">
          <Textarea size="sm" placeholder="Small (64px)" />
          <Textarea size="md" placeholder="Medium (76px - 기본 규격)" />
          <Textarea size="lg" placeholder="Large (104px)" />
        </div>
      </div>
    </div>
  ),
};
