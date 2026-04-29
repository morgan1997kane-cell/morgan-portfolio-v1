export type AssetGroupId = "cover" | "mainMedia" | "gallery" | "process" | "unused";

export type AssetKind = "image" | "video" | "unsupported";

export type ProjectInfo = {
  title: string;
  slug: string;
  category: string;
  note: string;
};

export type OrganizedAsset = {
  id: string;
  originalName: string;
  type: AssetKind;
  mimeType: string;
  extension: string;
  size: number;
  objectUrl: string | null;
  group: AssetGroupId;
  reason: string;
};

export type GroupedAssetIds = Record<AssetGroupId, string[]>;

export type AssetGroupMeta = {
  id: AssetGroupId;
  label: string;
  description: string;
  prefix: string;
};

export type SavedOrganizerState = {
  version: 2;
  savedAt: string;
  projectInfo: ProjectInfo;
  assets: Array<Omit<OrganizedAsset, "objectUrl">>;
  groupedAssetIds: GroupedAssetIds;
};
