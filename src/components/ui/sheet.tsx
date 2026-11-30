import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Portal,
  useOverlayBehavior,
  useControllableOpen,
  useFocusTrap,
  useA11yIds,
  useRegisterPresence,
} from "./overlay";
import { CloseIcon } from "./icons";

/**
 * Sheet — P.V UI Kit Sheet (Node 1953:14738, Page 1953:9029).
 *
 * P.V UI Kit 스펙:
 * - 화면 가장자리 슬라이드 패널 (Drawer/Sheet)
 * - 4개 방향: Right (기본 342px) / Left / Top / Bottom
 * - Scrollable / Non-scrollable 내부 본문 영역 지원
 * - SEED Design 200ms cubic-bezier(0.2, 0, 0, 1) 슬라이드 모션 & 딤드 블러 백드롭
 * - WAI-ARIA role="dialog", 포커스 트랩 및 ESC 닫기 완전 지원
 */
interface SheetCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<SheetCtx | null>(null);
const useSheet = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Sheet parts must be used within <Sheet>");
  return c;
};

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}
function Sheet({ open, defaultOpen = false, onOpenChange, children }: SheetProps) {
  const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
  const a11y = useA11yIds();
  return <Ctx.Provider value={{ open: value, setOpen: setValue, ...a11y }}>{children}</Ctx.Provider>;
}

const SheetTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = useSheet();
    return <button ref={ref} type="button" onClick={(e) => { setOpen(true); onClick?.(e); }} {...props} />;
  }
);
SheetTrigger.displayName = "SheetTrigger";

const SheetClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = useSheet();
    return <button ref={ref} type="button" onClick={(e) => { setOpen(false); onClick?.(e); }} {...props} />;
  }
);
SheetClose.displayName = "SheetClose";

type Side = "left" | "right" | "top" | "bottom";
const flush: Record<Side, string> = {
  right: "inset-y-0 right-0 h-full w-full max-w-[342px] border-l border-border",
  left: "inset-y-0 left-0 h-full w-full max-w-[342px] border-r border-border",
  top: "inset-x-0 top-0 w-full max-h-[80vh] border-b border-border",
  bottom: "inset-x-0 bottom-0 w-full max-h-[80vh] border-t border-border",
};
const insetPos: Record<Side, string> = {
  right: "inset-y-4 right-4 w-full max-w-[342px] rounded-[10px] border border-border shadow-2xl",
  left: "inset-y-4 left-4 w-full max-w-[342px] rounded-[10px] border border-border shadow-2xl",
  top: "inset-x-4 top-4 max-h-[80vh] rounded-[10px] border border-border shadow-2xl",
  bottom: "inset-x-4 bottom-4 max-h-[80vh] rounded-[10px] border border-border shadow-2xl",
};

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: Side;
  /** 여백 있는 플로팅 패널 */
  inset?: boolean;
  showClose?: boolean;
}
const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  ({ className, side = "right", inset = false, showClose = true, children, ...props }, ref) => {
    const { open, setOpen, labelProps } = useSheet();
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );
    useOverlayBehavior(open, () => setOpen(false));
    useFocusTrap(open, panelRef);
    if (!open) return null;
    return (
      <Portal>
        <div
          className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm transition-opacity duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
          onClick={() => setOpen(false)}
        >
          <div
            ref={mergeRef}
            role="dialog"
            aria-modal
            tabIndex={-1}
            data-node-id="1953:14738"
            {...labelProps}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "fixed flex flex-col overflow-auto bg-card shadow-2xl outline-none",
              "transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              inset ? insetPos[side] : flush[side],
              className
            )}
            {...props}
          >
            {showClose && (
              <button
                type="button"
                aria-label="닫기"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-secondary hover:text-foreground active:scale-90"
              >
                <CloseIcon className="size-4" />
              </button>
            )}
            {children}
          </div>
        </div>
      </Portal>
    );
  }
);
SheetContent.displayName = "SheetContent";

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col gap-1 p-6 pb-4", className)} {...props} />
);
const SheetTitle = ({ className, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId, setHasTitle } = useSheet();
  useRegisterPresence(setHasTitle);
  return (
    <h2
      id={id ?? titleId}
      className={cn("text-lg font-semibold leading-6 text-foreground", className)}
      {...props}
    />
  );
};
const SheetDescription = ({ className, id, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descId, setHasDesc } = useSheet();
  useRegisterPresence(setHasDesc);
  return <p id={id ?? descId} className={cn("text-xs leading-normal text-muted-foreground", className)} {...props} />;
};
const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-auto flex items-center justify-end gap-2.5 border-t border-border bg-secondary/30 px-6 py-4", className)} {...props} />
);

export { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose };
