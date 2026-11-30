import {
  AttachmentCard,
  AttachmentSize,
  AttachmentOrientation,
  AttachmentState,
  AttachmentMediaType,
} from "../components/ui/attachment";
import {
  FileTextIcon,
  ImageIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

export const attachmentStory: Story = {
  name: "Attachment",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=2229-15036",
  controls: [
    {
      type: "select",
      name: "orientation",
      label: "Orientation",
      options: ["horizontal", "vertical"],
      default: "horizontal",
    },
    {
      type: "select",
      name: "size",
      label: "Size",
      options: ["default", "small", "xsmall"],
      default: "default",
    },
    {
      type: "select",
      name: "state",
      label: "State",
      options: ["default", "idle", "error", "send"],
      default: "default",
    },
    {
      type: "select",
      name: "mediaType",
      label: "Media Type",
      options: ["icon", "image"],
      default: "image",
    },
    {
      type: "text",
      name: "title",
      label: "Title",
      default: "Design_System_v2.pdf",
    },
    {
      type: "text",
      name: "description",
      label: "Description",
      default: "PDF Document · 4.8 MB",
    },
    {
      type: "boolean",
      name: "showMedia",
      label: "Show Media",
      default: true,
    },
    {
      type: "boolean",
      name: "showActions",
      label: "Show Actions",
      default: true,
    },
  ],
  render: (args) => (
    <div className="flex flex-col gap-4 p-4">
      <AttachmentCard
        orientation={args.orientation as AttachmentOrientation}
        size={args.size as AttachmentSize}
        state={args.state as AttachmentState}
        mediaType={args.mediaType as AttachmentMediaType}
        title={String(args.title)}
        description={String(args.description)}
        showMedia={Boolean(args.showMedia)}
        showActions={Boolean(args.showActions)}
        src={
          args.mediaType === "image"
            ? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80"
            : undefined
        }
        progress={args.state === "send" ? 68 : undefined}
        onDownload={() => alert("다운로드 클릭")}
        onRemove={() => alert("삭제 클릭")}
      />
    </div>
  ),
  gallery: (
    <div className="flex flex-col gap-10">
      {/* 1. Horizontal Sizes */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Horizontal Cards — Sizes
        </h4>
        <div className="flex flex-wrap items-center gap-4">
          <AttachmentCard
            orientation="horizontal"
            size="default"
            title="PV_Design_Guidelines.pdf"
            description="PDF · 5.4 MB"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            orientation="horizontal"
            size="small"
            title="thumbnail_preview.png"
            description="PNG · 1.2 MB"
            src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=200&auto=format&fit=crop&q=80"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            orientation="horizontal"
            size="xsmall"
            title="changelog.txt"
            description="Text · 32 KB"
            onDownload={() => {}}
            onRemove={() => {}}
          />
        </div>
      </div>

      {/* 2. Vertical Cards */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Vertical Cards — Media & Documents
        </h4>
        <div className="flex flex-wrap items-start gap-4">
          <AttachmentCard
            orientation="vertical"
            size="default"
            title="Hero_Banner.jpg"
            description="JPG · 2.8 MB"
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            orientation="vertical"
            size="default"
            title="Quarterly_Report.pdf"
            description="PDF · 8.1 MB"
            mediaIcon={<FileTextIcon size={28} className="text-muted-foreground" />}
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            orientation="vertical"
            size="small"
            title="avatar_3d.png"
            description="PNG · 820 KB"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
            onDownload={() => {}}
            onRemove={() => {}}
          />
        </div>
      </div>

      {/* 3. States */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          States (Default, Idle, Send / Uploading, Error)
        </h4>
        <div className="flex flex-wrap items-center gap-4">
          <AttachmentCard
            state="default"
            title="Active_Attachment.docx"
            description="Word · 1.5 MB"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            state="idle"
            title="Draft_Document.sketch"
            description="Waiting for upload · 14.2 MB"
            onRemove={() => {}}
          />
          <AttachmentCard
            state="send"
            title="Uploading_Video.mp4"
            description="Uploading · 42.1 MB"
            progress={74}
            onRemove={() => {}}
          />
          <AttachmentCard
            state="error"
            title="Corrupted_Archive.zip"
            description="Upload failed · Network timeout"
            onRemove={() => {}}
          />
        </div>
      </div>

      {/* 4. Media Variants */}
      <div>
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Media Variants (Document Icon, Image Thumbnail, Destructive)
        </h4>
        <div className="flex flex-wrap items-center gap-4">
          <AttachmentCard
            mediaType="icon"
            mediaIcon={<FileTextIcon size={16} className="text-primary" />}
            title="invoice_2026_11.pdf"
            description="Receipt · 240 KB"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            mediaType="image"
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&auto=format&fit=crop&q=80"
            title="beach_sunset.jpeg"
            description="Photo · 3.4 MB"
            onDownload={() => {}}
            onRemove={() => {}}
          />
          <AttachmentCard
            mediaType="destructive"
            mediaIcon={<ImageIcon size={16} />}
            state="error"
            title="flagged_content.png"
            description="Blocked by security policy"
            onRemove={() => {}}
          />
        </div>
      </div>
    </div>
  ),
};
