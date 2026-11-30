import * as React from "react";
import {
  Sheet,
  SheetContent,
  type SheetContentProps,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "./sheet";
import { cn } from "../../lib/utils";

/**
 * Drawer — P.V UI Kit Drawer 컴포넌트 (Page 1953:9014, Node 1962:14345).
 * 화면 하단(또는 측면)에서 슬라이드되는 시트 패널. 상단 드래그 핸들(50×3px 알약 바) 및 SEED 200ms 모션 지원.
 */
export interface DrawerProps extends Omit<SheetContentProps, "side"> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: SheetContentProps["side"];
  /** 드래그 핸들 표시 여부 (기본 true) */
  showHandle?: boolean;
}

const DrawerHandle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("mx-auto my-2.5 h-1 w-12 shrink-0 rounded-full bg-muted-foreground/30", className)}
      {...props}
    />
  )
);
DrawerHandle.displayName = "DrawerHandle";

const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      defaultOpen,
      onOpenChange,
      side = "bottom",
      inset = true,
      showHandle = true,
      children,
      ...contentProps
    },
    ref
  ) => (
    <Sheet open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <SheetContent
        ref={ref}
        side={side}
        inset={inset}
        data-node-id="1962:14345"
        {...contentProps}
      >
        {showHandle && side === "bottom" && <DrawerHandle />}
        {children}
      </SheetContent>
    </Sheet>
  )
);
Drawer.displayName = "Drawer";

export {
  Drawer,
  DrawerHandle,
  SheetTrigger as DrawerTrigger,
  SheetClose as DrawerClose,
  SheetHeader as DrawerHeader,
  SheetTitle as DrawerTitle,
  SheetDescription as DrawerDescription,
  SheetFooter as DrawerFooter,
};
