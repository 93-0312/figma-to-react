import type * as React from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "../components/ui/input-otp";
import type { Story } from "../playground/types";

/** 6자리(3-3) 연결형 슬롯 묶음 — slot1="2", slot2 active, 나머지 빈칸 (P.V UI Kit 기본 상태). */
function ConnectedSlots() {
  return (
    <>
      <InputOTPGroup>
        <InputOTPSlot position="left" char="2" />
        <InputOTPSlot position="middle" active />
        <InputOTPSlot position="right" />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot position="left" />
        <InputOTPSlot position="middle" />
        <InputOTPSlot position="right" />
      </InputOTPGroup>
    </>
  );
}

/** 6자리 전부 채운 연결형 묶음 */
function FilledConnectedSlots() {
  return (
    <>
      <InputOTPGroup>
        <InputOTPSlot position="left" char="2" />
        <InputOTPSlot position="middle" char="4" />
        <InputOTPSlot position="right" char="8" />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot position="left" char="1" />
        <InputOTPSlot position="middle" char="5" />
        <InputOTPSlot position="right" char="9" />
      </InputOTPGroup>
    </>
  );
}

export const inputOtpStory: Story = {
  name: "Input OTP",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-16048",
  controls: [
    {
      type: "select",
      name: "size",
      label: "size",
      options: ["xs", "sm", "default", "lg"],
      default: "default",
    },
    { type: "boolean", name: "showTitle", label: "showTitle", default: true },
    { type: "text", name: "title", label: "title", default: "인증번호 입력" },
    { type: "boolean", name: "showBelowText", label: "showBelowText", default: true },
    {
      type: "text",
      name: "belowText",
      label: "belowText",
      default: "휴대폰으로 전송된 6자리 번호를 입력하세요.",
    },
  ],
  render: (args) => (
    <InputOTP
      size={args.size as "xs" | "sm" | "default" | "lg"}
      showTitle={Boolean(args.showTitle)}
      title={String(args.title)}
      showBelowText={Boolean(args.showBelowText)}
      belowText={String(args.belowText)}
    >
      <ConnectedSlots />
    </InputOTP>
  ),
  gallery: <InputOtpGallery />,
};

function InputOtpGallery() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      <Cell label="Default (32px) · 연결형 그룹 입력 중">
        <InputOTP size="default">
          <ConnectedSlots />
        </InputOTP>
      </Cell>

      <Cell label="Large (36px) · 연결형 그룹 입력 중">
        <InputOTP size="lg">
          <ConnectedSlots />
        </InputOTP>
      </Cell>

      <Cell label="Default · 전부 채움">
        <InputOTP size="default" showTitle={false} showBelowText={false}>
          <FilledConnectedSlots />
        </InputOTP>
      </Cell>

      <Cell label="Small (28px) · 독립 슬롯 4자리">
        <InputOTP size="sm" title="4자리 간편 비밀번호">
          <InputOTPSlot char="●" />
          <InputOTPSlot char="●" />
          <InputOTPSlot active />
          <InputOTPSlot />
        </InputOTP>
      </Cell>
    </div>
  );
}

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}
