import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Card — P.V UI Kit Card (Node 1953:27107, Page 1953:9007).
 *
 * P.V UI Kit 스펙:
 * - 14px 모서리 반경 (rounded-[14px])
 * - border-border, bg-card, shadow-xs
 * - 합성 구조: Card > CardHeader (Title, Description) > CardContent > CardFooter
 * - CardSection: 섹션 구분 및 배경 채움 (bg-secondary/40) 지원
 */
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-node-id="1953:27107"
      className={cn(
        "flex w-full flex-col rounded-[14px] border border-border bg-card text-card-foreground shadow-xs overflow-hidden",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1 p-6 pb-3", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-base font-semibold leading-6 tracking-tight text-foreground", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-xs leading-normal text-muted-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-1 text-sm text-foreground", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-2", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";

const CardSection = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { background?: boolean }
>(({ className, background = true, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "border-t border-border p-4 text-xs",
      background && "bg-secondary/40",
      className
    )}
    {...props}
  />
));
CardSection.displayName = "CardSection";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardSection,
};
