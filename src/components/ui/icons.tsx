import * as React from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Check,
  X,
  XCircle,
  Search,
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle2,
  Loader2,
  Eye,
  EyeOff,
  Calendar,
  Clock,
  ArrowRight,
  ArrowLeft,
  Upload,
  Download,
  Trash2,
  Settings,
  User,
  CornerDownLeft,
  Play,
  Pause,
  File,
  FileText,
  Image as LucideImage,
  Paperclip,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * P.V UI Kit Icons — Figma 공식 Lucide Icons (Node 1953:8996 "Icons")
 * & SEED Design 아이콘 규격
 */

export interface IconProps extends LucideProps {
  /** 아이콘 크기 (기본값: 16) */
  size?: number | string;
  className?: string;
}

/**
 * SEED Design 스타일의 통일된 Icon 래퍼 프리미티브
 */
export function createIcon(IconComponent: LucideIcon, displayName: string) {
  const Component = React.forwardRef<SVGSVGElement, IconProps>(
    ({ size = 16, className, strokeWidth = 2, ...props }, ref) => {
      return (
        <IconComponent
          ref={ref}
          size={size}
          strokeWidth={strokeWidth}
          className={cn("shrink-0 select-none", className)}
          aria-hidden="true"
          {...props}
        />
      );
    }
  );
  Component.displayName = displayName;
  return Component;
}

// P.V UI Kit 표준 시스템 아이콘 컴포넌트 목록
export const ChevronDownIcon = createIcon(ChevronDown, "ChevronDownIcon");
export const ChevronUpIcon = createIcon(ChevronUp, "ChevronUpIcon");
export const ChevronLeftIcon = createIcon(ChevronLeft, "ChevronLeftIcon");
export const ChevronRightIcon = createIcon(ChevronRight, "ChevronRightIcon");

export const PlusIcon = createIcon(Plus, "PlusIcon");
export const MinusIcon = createIcon(Minus, "MinusIcon");
export const CheckIcon = createIcon(Check, "CheckIcon");
export const CloseIcon = createIcon(X, "CloseIcon");
export const CloseCircleIcon = createIcon(XCircle, "CloseCircleIcon");
export const SearchIcon = createIcon(Search, "SearchIcon");

export const InfoIcon = createIcon(Info, "InfoIcon");
export const AlertCircleIcon = createIcon(AlertCircle, "AlertCircleIcon");
export const AlertTriangleIcon = createIcon(AlertTriangle, "AlertTriangleIcon");
export const CheckCircleIcon = createIcon(CheckCircle2, "CheckCircleIcon");

export const SpinnerIcon = createIcon(Loader2, "SpinnerIcon");
export const EyeIcon = createIcon(Eye, "EyeIcon");
export const EyeOffIcon = createIcon(EyeOff, "EyeOffIcon");
export const CalendarIcon = createIcon(Calendar, "CalendarIcon");
export const ClockIcon = createIcon(Clock, "ClockIcon");

export const ArrowRightIcon = createIcon(ArrowRight, "ArrowRightIcon");
export const ArrowLeftIcon = createIcon(ArrowLeft, "ArrowLeftIcon");
export const UploadIcon = createIcon(Upload, "UploadIcon");
export const DownloadIcon = createIcon(Download, "DownloadIcon");
export const TrashIcon = createIcon(Trash2, "TrashIcon");
export const SettingsIcon = createIcon(Settings, "SettingsIcon");
export const UserIcon = createIcon(User, "UserIcon");
export const ReturnIcon = createIcon(CornerDownLeft, "ReturnIcon");
export const PlayIcon = createIcon(Play, "PlayIcon");
export const PauseIcon = createIcon(Pause, "PauseIcon");

export const FileIcon = createIcon(File, "FileIcon");
export const FileTextIcon = createIcon(FileText, "FileTextIcon");
export const ImageIcon = createIcon(LucideImage, "ImageIcon");
export const PaperclipIcon = createIcon(Paperclip, "PaperclipIcon");

// 원본 Lucide 컴포넌트도 필요 시 직접 import 가능하도록 re-export
export {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Check,
  X,
  XCircle,
  Search,
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle2,
  Loader2,
  CornerDownLeft,
  Play,
  Pause,
  File,
  FileText,
  Paperclip,
};
