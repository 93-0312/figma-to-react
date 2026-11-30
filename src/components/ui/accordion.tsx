import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * Accordion / AccordionItem — P.V UI Kit Accordion (Node 1953:33091 & 1953:33181, Page 1953:8999).
 *
 * P.V UI Kit 스펙:
 * - 2가지 스타일: Line (기본 하단 구분선형) / Bordered (모서리 카드 테두리형)
 * - ChevronDownIcon 회전 (200ms cubic-bezier(0.2, 0, 0, 1))
 * - type single(단일 열림) / multiple(다중 열림) 지원
 * - WAI-ARIA role="region", aria-expanded, aria-controls 완전 접근성
 */
interface AccordionContextValue {
  isOpen: (v: string) => boolean;
  toggle: (v: string) => void;
  variant: "line" | "bordered";
}
const AccordionContext = React.createContext<AccordionContextValue | null>(null);

type AccordionBase = {
  className?: string;
  variant?: "line" | "bordered";
  children?: React.ReactNode;
};
export type AccordionProps = AccordionBase &
  (
    | { type?: "single"; value?: string; defaultValue?: string; onValueChange?: (v: string) => void }
    | { type: "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (v: string[]) => void }
  );

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>((props, ref) => {
  const { type = "single", variant = "line", className, children } = props;
  const isControlled = (props as { value?: unknown }).value !== undefined;
  const [internal, setInternal] = React.useState<string[]>(() => {
    const dv = (props as { defaultValue?: string | string[] }).defaultValue;
    return dv == null ? [] : Array.isArray(dv) ? dv : [dv];
  });
  const valueProp = (props as { value?: string | string[] }).value;
  const open = isControlled ? (Array.isArray(valueProp) ? valueProp : valueProp ? [valueProp] : []) : internal;

  const toggle = (v: string) => {
    let next: string[];
    if (type === "multiple") {
      next = open.includes(v) ? open.filter((x) => x !== v) : [...open, v];
      if (!isControlled) setInternal(next);
      (props as { onValueChange?: (x: string[]) => void }).onValueChange?.(next);
    } else {
      next = open.includes(v) ? [] : [v];
      if (!isControlled) setInternal(next);
      (props as { onValueChange?: (x: string) => void }).onValueChange?.(next[0] ?? "");
    }
  };

  return (
    <AccordionContext.Provider value={{ isOpen: (v) => open.includes(v), toggle, variant }}>
      <div
        ref={ref}
        data-node-id="1953:33091"
        className={cn(
          "w-full flex flex-col",
          variant === "bordered" && "gap-2.5",
          className
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
});
Accordion.displayName = "Accordion";

export interface AccordionItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  value: string;
  title: React.ReactNode;
  /** 제목 앞 아이콘 */
  icon?: React.ReactNode;
  /** 하단 구분선 표시 여부 (line 변형 시) */
  showSeparator?: boolean;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, title, icon, showSeparator = true, children, ...props }, ref) => {
    const ctx = React.useContext(AccordionContext);
    if (!ctx) throw new Error("AccordionItem must be used within Accordion");
    const open = ctx.isOpen(value);
    const baseId = React.useId();
    const triggerId = `${baseId}-trigger`;
    const panelId = `${baseId}-panel`;

    return (
      <div
        ref={ref}
        className={cn(
          "w-full transition-colors",
          ctx.variant === "line"
            ? showSeparator && "border-b border-border"
            : "rounded-[10px] border border-border bg-card px-4",
          className
        )}
        {...props}
      >
        <button
          type="button"
          id={triggerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => ctx.toggle(value)}
          className={cn(
            "flex w-full items-center justify-between gap-3 py-3.5 text-left outline-none select-none",
            "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
            "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:rounded-[8px]",
            "hover:text-primary"
          )}
        >
          <span className="flex flex-1 items-center gap-2.5 text-sm font-medium leading-5 text-foreground">
            {icon && <span className="inline-flex shrink-0 [&>svg]:size-4">{icon}</span>}
            <span>{title}</span>
          </span>
          <ChevronDownIcon
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              open && "rotate-180 text-foreground"
            )}
          />
        </button>
        {open && (
          <div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            className="pb-4 pt-1 text-xs leading-normal text-muted-foreground animate-in fade-in duration-200"
          >
            {children}
          </div>
        )}
      </div>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

export { Accordion, AccordionItem };
