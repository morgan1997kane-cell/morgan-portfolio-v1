import { ASSET_GROUPS } from "./rules";
import type { AssetGroupId, GroupedAssetIds, OrganizedAsset, ProjectInfo } from "./types";

const GROUP_JSON_KEYS: Record<AssetGroupId, "cover" | "mainMedia" | "gallery" | "process" | "unused"> = {
  cover: "cover",
  mainMedia: "mainMedia",
  gallery: "gallery",
  process: "process",
  unused: "unused"
};

export function buildSuggestedName(groupId: AssetGroupId, extension: string, index: number) {
  const group = ASSET_GROUPS.find((item) => item.id === groupId);
  const prefix = group?.prefix ?? "asset";
  const paddedIndex = String(index + 1).padStart(2, "0");
  const normalizedExtension = extension || "bin";

  return `${prefix}-${paddedIndex}.${normalizedExtension}`;
}

export function buildProjectJson(projectInfo: ProjectInfo, assets: OrganizedAsset[], groupedAssetIds: GroupedAssetIds) {
  const assetMap = new Map(assets.map((asset) => [asset.id, asset]));
  const payload = {
    title: projectInfo.title || "Untitled Project",
    slug: projectInfo.slug || "untitled-project",
    category: projectInfo.category || "unsorted",
    shortNote: projectInfo.note,
    cover: [] as unknown[],
    mainMedia: [] as unknown[],
    gallery: [] as unknown[],
    process: [] as unknown[],
    unused: [] as unknown[],
    generatedAt: new Date().toISOString(),
    notes: "Generated locally by Portfolio Asset Organizer MVP"
  };

  ASSET_GROUPS.forEach((group) => {
    const key = GROUP_JSON_KEYS[group.id];
    payload[key] = groupedAssetIds[group.id]
      .map((assetId, index) => {
        const asset = assetMap.get(assetId);

        if (!asset) {
          return null;
        }

        return {
          originalName: asset.originalName,
          suggestedName: buildSuggestedName(group.id, asset.extension, index),
          type: asset.type,
          extension: asset.extension,
          size: asset.size,
          group: group.id,
          sortOrder: index + 1
        };
      })
      .filter(Boolean);
  });

  return payload;
}
