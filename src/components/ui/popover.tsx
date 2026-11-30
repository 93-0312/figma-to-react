import * as React from "react";
import { cn } from "../../lib/utils";
import { useControllableOpen, useFocusTrap, useA11yIds, useRegisterPresence } from "./overlay";

/**
 * Popover — P.V UI Kit Popover (Page 1953:9024, Node 1953:17325).
 * 트리거 근처에 떠서 임의 콘텐츠(폼/텍스트 등)를 담는 비모달 플로팅 패널.
 *
 * 합성: Popover > PopoverTrigger + PopoverContent > PopoverHeader(PopoverTitle/PopoverDescription) + 임의 children.
 * Figma 구조 매핑:
 *  - 패널: w-80(320) · p-4(16) · gap-3(12) · bg-popover · rounded-[14px] · border border-border · shadow-lg
 *  - SEED 인터랙션: 150ms ease-[cubic-bezier(0.2,0,0,1)] 부드러운 페이드/스케일 진입
 *  - Title → PopoverTitle: 14/20 Pretendard medium foreground.
 *  - Description → PopoverDescription: 14/20 Pretendard regular text-muted-foreground.
 *  - Texts 프레임(gap 4) → PopoverHeader(gap-1).
 *
 * 동작/접근성: 트리거 aria-haspopup="dialog" + aria-expanded + aria-controls. 클릭 토글,
 * 바깥 클릭/ESC 로 닫힘(ESC 는 트리거로 포커스 복귀).
 * 패널 role="dialog" + aria-labelledby/describedby.
 */
interface PopoverCtx {
  open: boolean;
  setOpen: (o: boolean) => void;
  panelId: string;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  titleId: string;
  descId: string;
  setHasTitle: (v: boolean) => void;
  setHasDesc: (v: boolean) => void;
  labelProps: { "aria-labelledby"?: string; "aria-describedby"?: string };
}
const Ctx = React.createContext<PopoverCtx | null>(null);
const usePopover = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Popover parts must be used within <Popover>");
  return c;
};

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ open, defaultOpen = false, onOpenChange, className, children, ...props }, ref) => {
    const [value, setValue] = useControllableOpen(open, defaultOpen, onOpenChange);
    const a11y = useA11yIds();
    const panelId = React.useId();
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );

    // 바깥 클릭으로 닫기
    React.useEffect(() => {
      if (!value) return;
      const onPointerDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          setValue(false);
        }
      };
      document.addEventListener("mousedown", onPointerDown);
      return () => document.removeEventListener("mousedown", onPointerDown);
    }, [value, setValue]);

    return (
      <Ctx.Provider value={{ open: value, setOpen: setValue, panelId, triggerRef, ...a11y }}>
        <div
          ref={mergeRef}
          className={cn("relative inline-block", className)}
          data-node-id="1953:17325"
          {...props}
        >
          {children}
        </div>
      </Ctx.Provider>
    );
  }
);
Popover.displayName = "Popover";

export interface PopoverTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  ({ asChild, onClick, children, ...props }, ref) => {
    const { open, setOpen, panelId, triggerRef } = usePopover();
    const mergeRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      },
      [ref, triggerRef]
    );

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setOpen(!open);
      onClick?.(e);
    };

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<any>;
      return React.cloneElement(child, {
        ref: mergeRef,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? panelId : undefined,
        onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
          child.props?.onClick?.(e);
          handleClick(e);
        },
      });
    }

    return (
      <button
        ref={mergeRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = usePopover();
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
PopoverClose.displayName = "PopoverClose";

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 트리거 기준 가로 정렬 (기본 start) */
  align?: "start" | "center" | "end";
}

const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ className, align = "start", onKeyDown, children, ...props }, ref) => {
    const { open, setOpen, panelId, labelProps } = usePopover();
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const mergeRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        panelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref]
    );
    // 열림 시 패널로 포커스 이동 + Tab 순환, 닫힘 시 트리거로 포커스 복원
    useFocusTrap(open, panelRef);
    if (!open) return null;
    return (
      <div
        ref={mergeRef}
        role="dialog"
        id={panelId}
        tabIndex={-1}
        {...labelProps}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            setOpen(false);
          }
          onKeyDown?.(e);
        }}
        className={cn(
          "absolute top-full z-50 mt-2 flex w-80 flex-col gap-3 rounded-[14px] border border-border bg-popover p-4 shadow-lg outline-none",
          "transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
          align === "start" && "left-0",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "end" && "right-0",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
PopoverContent.displayName = "PopoverContent";

/** Figma "Texts" 프레임(제목+설명, gap 4) */
const PopoverHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col gap-1", className)} {...props} />
);

const PopoverTitle = ({ className, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId, setHasTitle } = usePopover();
  useRegisterPresence(setHasTitle);
  return (
    <h2
      id={id ?? titleId}
      className={cn("text-sm font-medium leading-5 text-foreground", className)}
      {...props}
    />
  );
};

const PopoverDescription = ({ className, id, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descId, setHasDesc } = usePopover();
  useRegisterPresence(setHasDesc);
  return (
    <p
      id={id ?? descId}
      className={cn("text-sm leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
};

export { Popover, PopoverTrigger, PopoverClose, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription };
