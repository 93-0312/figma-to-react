import { Spinner } from "../components/ui/spinner";
import type { SpinnerProps } from "../components/ui/spinner";
import type { Story } from "../playground/types";

const SIZES: NonNullable<SpinnerProps["size"]>[] = ["sm", "default", "lg"];

export const spinnerStory: Story = {
  name: "Spinner",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-14612",
  controls: [
    { type: "select", name: "size", label: "size", options: SIZES, default: "default" },
  ],
  render: (args) => (
    <div className="flex h-20 items-center justify-center">
      <Spinner size={args.size as SpinnerProps["size"]} className="text-primary" />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          크기 변형 (Small 12px / Default 16px / Large 24px)
        </span>
        <div className="flex items-center gap-8 text-foreground">
          <div className="flex flex-col items-center gap-2">
            <Spinner size="sm" />
            <span className="text-xs text-muted-foreground">Small (12px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Spinner size="default" />
            <span className="text-xs text-muted-foreground">Default (16px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Spinner size="lg" />
            <span className="text-xs text-muted-foreground">Large (24px)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          색상 토큰 적용
        </span>
        <div className="flex items-center gap-6">
          <Spinner className="text-primary" />
          <Spinner className="text-muted-foreground" />
          <Spinner className="text-success" />
          <Spinner className="text-destructive" />
        </div>
      </div>
    </div>
  ),
};
