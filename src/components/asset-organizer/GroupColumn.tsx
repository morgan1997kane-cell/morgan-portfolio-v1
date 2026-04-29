"use client";

import { AssetCard } from "./AssetCard";
import { buildSuggestedName } from "@/lib/asset-organizer/json";
import type { AssetGroupMeta, OrganizedAsset } from "@/lib/asset-organizer/types";

type GroupColumnProps = {
  group: AssetGroupMeta;
  assets: OrganizedAsset[];
  onCardDragStart: (assetId: string) => void;
  onDropToGroup: () => void;
  onDropBefore: (targetAssetId: string) => void;
  onRemoveAsset: (assetId: string) => void;
};

export function GroupColumn({ group, assets, onCardDragStart, onDropToGroup, onDropBefore, onRemoveAsset }: GroupColumnProps) {
  return (
    <section
      className="flex min-h-80 flex-col rounded-lg border hairline bg-graphite/42 p-3 backdrop-blur"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropToGroup();
      }}
    >
      <div className="mb-3 border-b hairline pb-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-[0.12em] text-mist">
            {group.label} <span className="text-steel/70">· {assets.length}</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-steel/65">
              {getGroupEnglishLabel(group.id)}
            </span>
          </h2>
        </div>
        <p className="mt-2 text-xs leading-5 text-steel">{group.description}</p>
      </div>
      <div className="flex flex-1 flex-col gap-3">
        {assets.length > 0 ? (
          assets.map((asset, index) => (
            <AssetCard
              asset={asset}
              key={asset.id}
              onDragStart={onCardDragStart}
              onDropBefore={onDropBefore}
              onRemove={onRemoveAsset}
              suggestedName={buildSuggestedName(group.id, asset.extension, index)}
            />
          ))
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-md border border-dashed border-mist/10 px-4 py-8 text-center text-xs uppercase tracking-[0.18em] text-steel">
            <span>
              尚未导入素材
              <span className="mt-2 block text-steel/65">No files yet</span>
              <span className="mt-4 block normal-case tracking-[0.08em] text-steel/75">
                将图片或视频拖入这里开始整理
              </span>
              <span className="mt-1 block normal-case tracking-[0.08em] text-steel/55">
                Drag images or videos here to start
              </span>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

function getGroupEnglishLabel(groupId: string) {
  const labels: Record<string, string> = {
    cover: "Cover",
    mainMedia: "Main Media",
    gallery: "Gallery",
    process: "Process",
    unused: "Unused"
  };

  return labels[groupId] ?? groupId;
}
