import * as React from "react";
import { Playground } from "./playground/Playground";
import type { Story } from "./playground/types";
import { actionButtonStory } from "./stories/action-button.story";
import { checkboxStory } from "./stories/checkbox.story";
import { inputStory } from "./stories/input.story";
import { labelStory } from "./stories/label.story";
import { fieldStory } from "./stories/field.story";
import { selectStory } from "./stories/select.story";
import { switchStory } from "./stories/switch.story";
import { separatorStory } from "./stories/separator.story";
import { skeletonStory } from "./stories/skeleton.story";
import { spinnerStory } from "./stories/spinner.story";
import { textareaStory } from "./stories/textarea.story";
import { avatarStory } from "./stories/avatar.story";
import { badgeStory } from "./stories/badge.story";
import { radioGroupStory } from "./stories/radio-group.story";
import { segmentedControlStory } from "./stories/segmented-control.story";
import { tabsStory } from "./stories/tabs.story";
import { accordionStory } from "./stories/accordion.story";
import { collapsibleStory } from "./stories/collapsible.story";
import { breadcrumbStory } from "./stories/breadcrumb.story";
import { alertStory } from "./stories/alert.story";
import { toastStory } from "./stories/toast.story";
import { tooltipStory } from "./stories/tooltip.story";
import { dialogStory } from "./stories/dialog.story";
import { alertDialogStory } from "./stories/alert-dialog.story";
import { sheetStory } from "./stories/sheet.story";
import { progressStory } from "./stories/progress.story";
import { aspectRatioStory } from "./stories/aspect-ratio.story";
import { cardStory } from "./stories/card.story";
import { popoverStory } from "./stories/popover.story";
import { paginationStory } from "./stories/pagination.story";
import { formStory } from "./stories/form.story";
import { toggleStory } from "./stories/toggle.story";
import { toolbarStory } from "./stories/toolbar.story";
import { comboboxStory } from "./stories/combobox.story";
import { autocompleteStory } from "./stories/autocomplete.story";
import { numberFieldStory } from "./stories/number-field.story";
import { meterStory } from "./stories/meter.story";
import { compactPaginationStory } from "./stories/compact-pagination.story";
import { fieldsetStory } from "./stories/fieldset.story";
import { loaderStory } from "./stories/loader.story";
import { attachmentStory } from "./stories/attachment.story";
import { itemStory } from "./stories/item.story";
import { markerStory } from "./stories/marker.story";

// P.V UI Kit 공식 구조와 통합된 정예 컴포넌트 목록 (단일 + 그룹 통합)
const STORIES: Story[] = [
  actionButtonStory,
  inputStory,             // Input & Input Group 통합
  textareaStory,
  numberFieldStory,
  checkboxStory,          // Checkbox & Checkbox Group 통합
  radioGroupStory,        // Radio & Radio Group 통합
  toggleStory,            // Toggle & Toggle Group 통합
  switchStory,
  selectStory,
  comboboxStory,
  autocompleteStory,
  fieldStory,
  labelStory,
  itemStory,              // Item (List Item / Row / Slots)
  markerStory,            // Marker (Guide / Button / Spinner / Link Marker)
  formStory,
  fieldsetStory,
  dialogStory,
  alertDialogStory,
  sheetStory,
  popoverStory,
  tooltipStory,
  toastStory,
  tabsStory,
  segmentedControlStory,
  breadcrumbStory,
  paginationStory,
  compactPaginationStory,
  toolbarStory,
  cardStory,
  attachmentStory,        // Attachment (Horizontal / Vertical Cards & Media)
  separatorStory,
  badgeStory,
  avatarStory,            // Avatar & Avatar Group 통합
  accordionStory,
  collapsibleStory,
  alertStory,
  spinnerStory,
  loaderStory,
  progressStory,
  meterStory,
  skeletonStory,
  aspectRatioStory,
];

// 사이드바 표시용 인덱스 순서 (알파벳 정렬)
const navOrder = STORIES.map((_, i) => i).sort((a, b) =>
  STORIES[a].name.localeCompare(STORIES[b].name)
);

export default function App() {
  const [active, setActive] = React.useState(0);
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const story = STORIES[active];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* 상단 바 */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/80 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">P.V UI Kit</span>
          <span className="text-sm text-muted-foreground">· React Playground ({STORIES.length} components)</span>
        </div>
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="rounded-radius border border-input bg-card px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <div className="flex">
        {/* 사이드바 */}
        <aside className="sticky top-12 h-[calc(100vh-3rem)] w-64 shrink-0 overflow-y-auto border-r border-border p-3">
          <div className="mb-2 px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Components ({STORIES.length})
          </div>
          <nav className="flex flex-col gap-0.5">
            {navOrder.map((idx) => {
              const s = STORIES[idx];
              const isSelected = active === idx;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`flex items-center rounded-radius px-3 py-1.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {s.name}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* 메인 영역 */}
        <main className="min-w-0 flex-1 p-8">
          <Playground story={story} />
        </main>
      </div>
    </div>
  );
}
