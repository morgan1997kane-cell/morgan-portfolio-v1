import type { AssetGroupId, AssetGroupMeta, AssetKind } from "./types";

export const ASSET_GROUPS: AssetGroupMeta[] = [
  {
    id: "cover",
    label: "封面候选",
    description: "Cover / Poster, hero, thumbnail and cover candidates.",
    prefix: "cover"
  },
  {
    id: "mainMedia",
    label: "主展示媒体",
    description: "Main Media / Primary films, renders, edits and showreel media.",
    prefix: "main"
  },
  {
    id: "gallery",
    label: "补充展示",
    description: "Gallery / Supplemental stills and presentation imagery.",
    prefix: "gallery"
  },
  {
    id: "process",
    label: "过程 / 测试",
    description: "Process / WIP, test, layout, viewport and draft material.",
    prefix: "process"
  },
  {
    id: "unused",
    label: "暂不使用",
    description: "Unused / Unsupported, ambiguous or parked files.",
    prefix: "unused"
  }
];

const IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "gif"]);
const VIDEO_EXTENSIONS = new Set(["mp4", "mov", "m4v", "webm"]);
const COVER_TOKENS = ["cover", "poster", "hero", "thumbnail", "thumb"];
const MAIN_MEDIA_TOKENS = ["main", "final", "edit", "render", "showreel", "film"];
const PROCESS_TOKENS = ["test", "wip", "preview", "draft", "temp", "process", "layout", "clay", "wire", "viewport"];

export function getExtension(fileName: string) {
  const extension = fileName.split(".").pop();

  return extension ? extension.toLowerCase() : "";
}

export function getAssetKind(file: File, extension: string): AssetKind {
  if (file.type.startsWith("image/") && IMAGE_EXTENSIONS.has(extension)) {
    return "image";
  }

  if (file.type.startsWith("video/") && VIDEO_EXTENSIONS.has(extension)) {
    return "video";
  }

  if (IMAGE_EXTENSIONS.has(extension)) {
    return "image";
  }

  if (VIDEO_EXTENSIONS.has(extension)) {
    return "video";
  }

  return "unsupported";
}

export function classifyAsset(file: File): { group: AssetGroupId; kind: AssetKind; extension: string; reason: string } {
  const extension = getExtension(file.name);
  const kind = getAssetKind(file, extension);
  const normalizedName = file.name.toLowerCase();
  const hasToken = (tokens: string[]) => tokens.some((token) => normalizedName.includes(token));

  if (kind === "unsupported") {
    return {
      group: "unused",
      kind,
      extension,
      reason: "unsupported file type"
    };
  }

  if (hasToken(PROCESS_TOKENS)) {
    return {
      group: "process",
      kind,
      extension,
      reason: "wip/test/preview matched process"
    };
  }

  if (kind === "image" && hasToken(COVER_TOKENS)) {
    return {
      group: "cover",
      kind,
      extension,
      reason: "filename contains cover/poster/hero/thumbnail"
    };
  }

  if (kind === "video" && hasToken(MAIN_MEDIA_TOKENS)) {
    return {
      group: "mainMedia",
      kind,
      extension,
      reason: "video file matched main/final/render"
    };
  }

  if (kind === "video") {
    return {
      group: "mainMedia",
      kind,
      extension,
      reason: "video defaults to main media"
    };
  }

  if (kind === "image") {
    return {
      group: "gallery",
      kind,
      extension,
      reason: "image defaults to gallery"
    };
  }

  return {
    group: "unused",
    kind,
    extension,
    reason: "unable to classify"
  };
}

export function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function slugifyTitle(value: string) {
  const slug = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "untitled-project";
}
