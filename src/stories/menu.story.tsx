import {
  Menu,
  MenuItem,
  MenuGroupTitle,
  MenuSeparator,
} from "../components/ui/menu";
import type { Story } from "../playground/types";
import { PlayIcon, PauseIcon, TrashIcon, ChevronRightIcon } from "../components/ui/icons";

export const menuStory: Story = {
  name: "Menu",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-21361",
  controls: [
    { type: "boolean", name: "autoSave", label: "Auto save (switch)", default: false },
    { type: "boolean", name: "shuffleSelected", label: "Shuffle selected", default: true },
    { type: "boolean", name: "showShortcuts", label: "show shortcuts", default: true },
  ],
  render: (args, setArg) => (
    <div className="w-[220px]">
      <Menu>
        <MenuGroupTitle>Playback</MenuGroupTitle>
        <MenuItem
          icon={<PlayIcon className="size-4" />}
          shortcut={args.showShortcuts ? "⌘P" : undefined}
        >
          Play
        </MenuItem>
        <MenuItem
          type="disabled"
          icon={<PauseIcon className="size-4" />}
          shortcut={args.showShortcuts ? "⇧⌘P" : undefined}
        >
          Pause
        </MenuItem>
        <MenuSeparator />
        <MenuItem
          selected={Boolean(args.shuffleSelected)}
          onClick={() => setArg("shuffleSelected", !args.shuffleSelected)}
        >
          Shuffle
        </MenuItem>
        <MenuItem selected>Repeat</MenuItem>
        <MenuItem type="disabled" selected>
          Enhanced Audio
        </MenuItem>
        <MenuGroupTitle separator>Options</MenuGroupTitle>
        <MenuItem
          selected
          showSwitch
          switchChecked={Boolean(args.autoSave)}
          onSwitchChange={(v) => setArg("autoSave", v)}
        >
          Auto save
        </MenuItem>
        <MenuSeparator />
        <MenuItem selected showRightIcon rightIcon={<ChevronRightIcon className="size-4" />}>
          Add to Playlist
        </MenuItem>
        <MenuSeparator />
        <MenuItem
          type="destructive"
          icon={<TrashIcon className="size-4 text-destructive" />}
          shortcut={args.showShortcuts ? "⌘⌫" : undefined}
        >
          Delete
        </MenuItem>
      </Menu>
    </div>
  ),
  gallery: <MenuGallery />,
};

function MenuGallery() {
  const types = ["default", "destructive", "disabled"] as const;
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">
          P.V UI Kit Dropdown Menu Item (Type × Size)
        </span>
        {types.map((t) => (
          <div key={t} className="flex items-start gap-4">
            <span className="w-20 pt-1.5 text-xs text-muted-foreground">{t}</span>
            <div className="w-[180px]">
              <Menu>
                <MenuItem
                  type={t}
                  icon={<PlayIcon className="size-4" />}
                  showRightIcon
                >
                  Label
                </MenuItem>
              </Menu>
            </div>
            <div className="w-[180px]">
              <Menu>
                <MenuItem type={t} selected showRightIcon>
                  Label
                </MenuItem>
              </Menu>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">부속: 스위치 / 단축키 / 그룹 타이틀·구분선</span>
        <div className="w-[220px]">
          <Menu>
            <MenuGroupTitle>Group</MenuGroupTitle>
            <MenuItem icon={<PlayIcon className="size-4" />} shortcut="⌘K">
              Shortcut
            </MenuItem>
            <MenuItem selected showSwitch switchChecked>
              Switch on
            </MenuItem>
            <MenuItem selected showSwitch>
              Switch off
            </MenuItem>
            <MenuGroupTitle separator>Titled group</MenuGroupTitle>
            <MenuItem selected showRightIcon>
              Submenu
            </MenuItem>
            <MenuSeparator />
            <MenuItem type="destructive" icon={<TrashIcon className="size-4 text-destructive" />}>
              Delete
            </MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
}
