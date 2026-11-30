import { Skeleton } from "../components/ui/skeleton";
import type { Story } from "../playground/types";

export const skeletonStory: Story = {
  name: "Skeleton",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1957-49254",
  controls: [],
  render: () => (
    <div className="flex w-[320px] items-center gap-4 rounded-[14px] border border-border p-4 bg-card">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="h-8 w-16 rounded-[8px]" />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          텍스트 및 아바타 플레이스홀더
        </span>
        <div className="flex flex-col gap-2 max-w-sm">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          카드형 컴포넌트 로딩 스켈레톤
        </span>
        <div className="flex w-[320px] flex-col gap-3 rounded-[14px] border border-border p-4 bg-card">
          <Skeleton className="h-32 w-full rounded-[10px]" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-3 w-full" />
          <div className="flex justify-between items-center pt-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-8 w-20 rounded-[8px]" />
          </div>
        </div>
      </div>
    </div>
  ),
};
