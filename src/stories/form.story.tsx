import { Form } from "../components/ui/form";
import { Field } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { ActionButton } from "../components/ui/action-button";
import { Select } from "../components/ui/select";
import type { Story } from "../playground/types";

export const formStory: Story = {
  name: "Form",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1953-20650",
  controls: [
    { type: "text", name: "submitLabel", label: "submit label", default: "제출하기" },
    { type: "boolean", name: "required", label: "required", default: false },
    { type: "boolean", name: "invalid", label: "invalid (error)", default: false },
  ],
  render: (args) => (
    <div className="w-[280px]">
      <Form onSubmit={(e) => e.preventDefault()}>
        <Field label="아이디" htmlFor="form-a" required={Boolean(args.required)}>
          <Input id="form-a" placeholder="아이디를 입력하세요" />
        </Field>
        <Field
          label="비밀번호"
          htmlFor="form-b"
          required={Boolean(args.required)}
          error={args.invalid ? "비밀번호 형식이 올바르지 않습니다." : undefined}
        >
          <Input id="form-b" type="password" placeholder="••••••••" invalid={Boolean(args.invalid)} />
        </Field>
        <ActionButton type="submit" variant="brandSolid" size="medium" className="w-full">
          {String(args.submitLabel)}
        </ActionButton>
      </Form>
    </div>
  ),
  gallery: <FormGallery />,
};

function FormGallery() {
  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex w-[280px] flex-col gap-2">
        <span className="text-xs text-muted-foreground">기본 로그인 폼 (Field ×2 + ActionButton)</span>
        <Form>
          <Field label="이메일" htmlFor="g-a">
            <Input id="g-a" placeholder="name@example.com" />
          </Field>
          <Field label="비밀번호" htmlFor="g-b">
            <Input id="g-b" type="password" placeholder="••••••••" />
          </Field>
          <ActionButton type="submit" variant="brandSolid" size="medium" className="w-full">
            로그인
          </ActionButton>
        </Form>
      </div>

      <div className="flex w-[280px] flex-col gap-2">
        <span className="text-xs text-muted-foreground">조합 예 (Select / 설명 / 에러 포함)</span>
        <Form>
          <Field label="이름" htmlFor="g-name" required description="실명을 입력하세요.">
            <Input id="g-name" placeholder="홍길동" />
          </Field>
          <Field label="직군" htmlFor="g-role">
            <Select
              id="g-role"
              options={[
                { value: "fe", label: "프론트엔드" },
                { value: "be", label: "백엔드" },
                { value: "design", label: "디자인" },
              ]}
              placeholder="선택…"
            />
          </Field>
          <Field label="이메일" htmlFor="g-email" required error="이메일 형식이 아닙니다.">
            <Input id="g-email" placeholder="you@example.com" invalid />
          </Field>
          <ActionButton type="submit" variant="brandSolid" size="medium" className="w-full">
            가입 완료
          </ActionButton>
        </Form>
      </div>
    </div>
  );
}
