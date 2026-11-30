import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { switchVariants } from "./switch";
import { ChevronRightIcon } from "./icons";

/**
 * Menu — P.V UI Kit Dropdown Menu 컴포넌트 (Page 1953:9015, Node 1953:21361).
 *
 * 구성:
 *  - 패널(Menu): rounded-[10px], border border-border, bg-popover, shadow-md, p-1, gap-0.5.
 *  - 항목(MenuItem): 3종 사이즈(sm: 28px, default/md: 32px, lg: 36px), rounded-[6px], SEED 150ms 햅틱 축소.
 *  - 그룹 라벨(MenuGroupTitle / MenuLabel), 구분선(MenuSeparator), 단축키(MenuShortcut).
 */
const menuItemVariants = cva(
  "flex w-full select-none items-center rounded-[6px] px-2 text-left font-medium outline-none transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98]",
  {
    variants: {
      size: {
        sm: "h-7 text-xs",
        default: "h-8 text-sm",
        lg: "h-9 text-base",
      },
      type: {
        default:
          "text-foreground hover:bg-secondary focus-visible:bg-secondary",
        accent:
          "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
        destructive:
          "text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10",
        disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
      },
    },
    defaultVariants: {
      size: "default",
      type: "default",
    },
  }
);

export interface MenuProps extends React.HTMLAttributes<HTMLDivElement> {}

const Menu = React.forwardRef<HTMLDivElement, MenuProps>(
  ({ className, children, onKeyDown, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    const moveFocus = (dir: 1 | -1 | "first" | "last") => {
      const items = Array.from(
        innerRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-menu-item]:not([disabled])"
        ) ?? []
      );
      if (!items.length) return;
      if (dir === "first") return items[0].focus();
      if (dir === "last") return items[items.length - 1].focus();
      const idx = items.findIndex((el) => el === document.activeElement);
      items[(idx + dir + items.length) % items.length]?.focus();
    };

    return (
      <div
        ref={innerRef}
        role="menu"
        aria-orientation="vertical"
        data-node-id="1953:21361"
        className={cn(
          "flex flex-col gap-0.5 rounded-[10px] border border-border bg-popover p-1 shadow-md",
          className
        )}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            moveFocus(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            moveFocus(-1);
          } else if (e.key === "Home") {
            e.preventDefault();
            moveFocus("first");
          } else if (e.key === "End") {
            e.preventDefault();
            moveFocus("last");
          }
          onKeyDown?.(e);
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Menu.displayName = "Menu";

export interface MenuItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">,
    VariantProps<typeof menuItemVariants> {
  /** 좌측 아이콘 */
  icon?: React.ReactNode;
  selected?: boolean;
  /** 우측 화살표 표시 */
  showRightIcon?: boolean;
  /** 우측 커스텀 아이콘 */
  rightIcon?: React.ReactNode;
  /** 단축키 텍스트 */
  shortcut?: string;
  /** 우측 스위치 표시 */
  showSwitch?: boolean;
  switchChecked?: boolean;
  onSwitchChange?: (checked: boolean) => void;
}

const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>(
  (
    {
      className,
      size,
      type,
      icon,
      selected = false,
      showRightIcon = false,
      rightIcon,
      shortcut,
      showSwitch = false,
      switchChecked = false,
      onSwitchChange,
      onClick,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || type === "disabled";
    return (
      <button
        ref={ref}
        type="button"
        role={showSwitch ? "menuitemcheckbox" : "menuitem"}
        aria-checked={showSwitch ? switchChecked : undefined}
        disabled={isDisabled}
        data-menu-item=""
        data-node-id="1953:21361"
        className={cn(
          menuItemVariants({ size, type: isDisabled ? "disabled" : type }),
          isDisabled && "pointer-events-none",
          className
        )}
        onClick={(e) => {
          if (showSwitch) onSwitchChange?.(!switchChecked);
          onClick?.(e);
        }}
        {...props}
      >
        {selected ? (
          <span className="size-4 shrink-0" aria-hidden />
        ) : icon ? (
          <span className="inline-flex size-4 shrink-0 items-center justify-center opacity-80 [&_svg]:size-4 mr-1">
            {icon}
          </span>
        ) : null}
        <span className="min-w-0 flex-1 truncate px-1">{children}</span>
        {showSwitch ? (
          <span
            data-state={switchChecked ? "on" : "off"}
            aria-hidden
            className={cn(switchVariants({ size: "sm" }), "pointer-events-none ml-2")}
          >
            <span
              data-state={switchChecked ? "on" : "off"}
              className="block size-[10px] rounded-full bg-card shadow-xs transition-transform data-[state=on]:translate-x-2.5"
            />
          </span>
        ) : null}
        {shortcut ? <MenuShortcut className="ml-2">{shortcut}</MenuShortcut> : null}
        {showRightIcon ? (
          <span className="inline-flex size-4 shrink-0 items-center justify-center opacity-80 [&_svg]:size-4 ml-1">
            {rightIcon ?? <ChevronRightIcon className="size-4" />}
          </span>
        ) : null}
      </button>
    );
  }
);
MenuItem.displayName = "MenuItem";

const MenuShortcut = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "shrink-0 rounded-[4px] px-1 py-0.5 text-xs font-mono text-muted-foreground opacity-80",
      className
    )}
    {...props}
  />
));
MenuShortcut.displayName = "MenuShortcut";

export interface MenuGroupTitleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  separator?: boolean;
}

const MenuGroupTitle = React.forwardRef<HTMLDivElement, MenuGroupTitleProps>(
  ({ className, separator = false, children, ...props }, ref) => (
    <div
      ref={ref}
      role="presentation"
      className={cn("flex flex-col gap-0.5 px-2", className)}
      {...props}
    >
      {separator ? (
        <div className="py-1" role="separator" aria-orientation="horizontal">
          <div className="border-t border-border" />
        </div>
      ) : null}
      {children != null ? (
        <div className="flex h-7 items-center text-xs font-medium text-muted-foreground">
          <span className="min-w-0 flex-1 truncate">{children}</span>
        </div>
      ) : null}
    </div>
  )
);
MenuGroupTitle.displayName = "MenuGroupTitle";

const MenuSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    aria-orientation="horizontal"
    className={cn("my-1 h-px bg-border", className)}
    {...props}
  />
));
MenuSeparator.displayName = "MenuSeparator";

export {
  Menu,
  MenuItem,
  MenuGroupTitle,
  MenuGroupTitle as MenuLabel,
  MenuSeparator,
  MenuShortcut,
  menuItemVariants,
};
