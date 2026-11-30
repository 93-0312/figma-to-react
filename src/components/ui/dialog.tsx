import * as React from "react";
import { cn } from "../../lib/utils";
import {
  Portal,
  backdropClass,
  useOverlayBehavior,
  useControllableOpen,
  useFocusTrap,
  useA11yIds,
  useRegisterPresence,
} from "./overlay";
import { CloseIcon } from "./icons";

/**
 * P.V UI Kit Dialog — SEED Design 인터랙션 규격 적용
 *
 * - Figma Node: 1953:22846 (Page 1953:9013 "Dialog •")
 * - SEED Interaction:
 *   - 부드러운 딤드 백드롭 블러 (black/50 + backdrop-blur-sm)
 *   - 150ms cubic-bezier(0.2, 0, 0, 1) 모달 팝업 모션 (zoom-in-95 + fade-in-0)
 *   - 닫기 버튼 active:scale-90 햅틱 모션
 *   - 키보드 ESC 및 바깥 클릭 스크롤 잠금 완벽 지원
 */
interface DialogCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  role: "dialog" | "alertdialog";
  dismissable: boolean;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<DialogCtx | null>(null);
const useDialog = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Dialog parts must be used within <Dialog>");
  return c;
};

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 내부용: alertdialog 역할 + 바깥클릭 비활성 */
  role?: "dialog" | "alertdialog";
  dismissable?: boolean;
  children?: React.ReactNode;
}

function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  role = "dialog",
  dismissable = true,
  children,
}: DialogProps) {
  const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
  const a11y = useA11yIds();
  return (
    <Ctx.Provider value={{ open: value, setOpen: setValue, role, dismissable, ...a11y }}>
      {children}
    </Ctx.Provider>
  );
}

const DialogTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = useDialog();
    return (
      <button
        ref={ref}
        type="button"
        onClick={(e) => {
          setOpen(true);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
DialogTrigger.displayName = "DialogTrigger";

const DialogClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = useDialog();
    return (
      <button
        ref={ref}
        type="button"
        onClick={(e) => {
          setOpen(false);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
DialogClose.displayName = "DialogClose";

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  showClose?: boolean;
}
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, showClose = true, children, ...props }, ref) => {
    const { open, setOpen, role, dismissable, labelProps } = useDialog();
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );
    useOverlayBehavior(open, () => dismissable && setOpen(false));
    useFocusTrap(open, panelRef);
    if (!open) return null;

    return (
      <Portal>
        <div
          className={cn(
            backdropClass,
            "flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm",
            "animate-in fade-in-0 duration-150"
          )}
          onClick={() => dismissable && setOpen(false)}
        >
          <div
            ref={mergeRef}
            role={role}
            aria-modal
            tabIndex={-1}
            {...labelProps}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative flex w-full max-w-[448px] flex-col overflow-hidden rounded-radius-2xl border border-border bg-popover text-foreground outline-none shadow-xl",
              "animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
              className
            )}
            {...props}
          >
            {showClose && (
              <button
                type="button"
                aria-label="닫기"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-all duration-100 hover:bg-neutral-100 hover:text-foreground active:scale-90 dark:hover:bg-neutral-800"
              >
                <CloseIcon size={16} />
              </button>
            )}
            {children}
          </div>
        </div>
      </Portal>
    );
  }
);
DialogContent.displayName = "DialogContent";

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />
);

/** 본문 영역 */
const DialogBody = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("px-6 pb-6 text-sm text-foreground/90", className)} {...props} />
);

const DialogTitle = ({ className, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId, setHasTitle } = useDialog();
  useRegisterPresence(setHasTitle);
  return (
    <h2
      id={id ?? titleId}
      className={cn("text-lg font-semibold leading-6 tracking-tight text-foreground", className)}
      {...props}
    />
  );
};

const DialogDescription = ({ className, id, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descId, setHasDesc } = useDialog();
  useRegisterPresence(setHasDesc);
  return <p id={id ?? descId} className={cn("text-sm leading-5 text-muted-foreground", className)} {...props} />;
};

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex items-center justify-end gap-2 border-t border-border bg-neutral-50/50 px-6 py-4 dark:bg-neutral-900/50",
      className
    )}
    {...props}
  />
);

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
};
