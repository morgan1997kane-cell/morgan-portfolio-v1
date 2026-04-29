"use client";

import { useState } from "react";
import { ASSET_GROUPS, formatFileSize } from "@/lib/asset-organizer/rules";
import type { AssetGroupId, OrganizedAsset } from "@/lib/asset-organizer/types";

type AssetCardProps = {
  asset: OrganizedAsset;
  suggestedName: string;
  onDragStart: (assetId: string) => void;
  onDropBefore: (assetId: string) => void;
  onRemove: (assetId: string) => void;
};

export function AssetCard({ asset, suggestedName, onDragStart, onDropBefore, onRemove }: AssetCardProps) {
  const groupLabel = getGroupLabel(asset.group);
  const [videoPreviewFailed, setVideoPreviewFailed] = useState(false);
  const canShowImage = asset.type === "image" && Boolean(asset.objectUrl);
  const canShowVideo = asset.type === "video" && Boolean(asset.objectUrl) && !videoPreviewFailed;

  return (
    <article
      className="group rounded-lg border hairline bg-ink/68 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.26)] transition hover:-translate-y-0.5 hover:border-mist/25 hover:bg-graphite/80"
      draggable
      onDragOver={(event) => event.preventDefault()}
      onDragStart={() => onDragStart(asset.id)}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onDropBefore(asset.id);
      }}
    >
      <div className="media-sheen aspect-video rounded-md border hairline bg-black/60">
        {canShowImage ? <img alt={asset.originalName} className="h-full w-full object-cover" src={asset.objectUrl ?? ""} /> : null}
        {canShowVideo ? (
          <video
            className="h-full w-full object-cover"
            muted
            onError={() => setVideoPreviewFailed(true)}
            playsInline
            preload="metadata"
            src={asset.objectUrl ?? ""}
          />
        ) : null}
        {asset.type === "video" && (!asset.objectUrl || videoPreviewFailed) ? (
          <PreviewFallback
            title="视频可参与整理"
            helper="This video format may not preview in this browser."
          />
        ) : null}
        {asset.type === "image" && !asset.objectUrl ? (
          <PreviewFallback title="预览需重新导入" helper="Re-import the file to restore preview." />
        ) : null}
        {asset.type === "unsupported" ? <PreviewFallback title="不支持的格式" helper="Unsupported" /> : null}
      </div>
      <div className="mt-3 space-y-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.16em] text-steel">
              文件名 <span className="text-steel/60">File Name</span>
            </span>
            <button
              aria-label={`移除 ${asset.originalName}`}
              className="rounded border hairline px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-steel opacity-80 transition hover:border-ember/50 hover:text-ember"
              onClick={() => onRemove(asset.id)}
              type="button"
            >
              移除
            </button>
          </div>
          <h3 className="min-w-0 break-words text-sm font-semibold leading-5 text-mist">{asset.originalName}</h3>
        </div>
        <div className="rounded-md border hairline bg-signal/[0.04] px-2 py-2 text-xs leading-5 text-steel">
          <span className="block text-[10px] uppercase tracking-[0.16em] text-steel/80">
            建议命名 <span className="text-steel/55">Suggested Name</span>
          </span>
          <span className="mt-1 block break-words font-semibold text-mist">{suggestedName}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] text-steel">
          <AssetMeta label="类型" helper="Type" value={asset.type} />
          <AssetMeta label="格式" helper="Extension" value={asset.extension || "none"} />
          <AssetMeta label="大小" helper="Size" value={formatFileSize(asset.size)} />
          <AssetMeta label="分组" helper="Group" value={groupLabel} />
        </div>
        <div className="rounded-md border hairline bg-mist/[0.03] px-2 py-2 text-xs leading-5 text-steel">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.16em] text-steel/80">
            推荐原因 <span className="text-steel/55">Recommendation</span>
          </span>
          <span>{getRecommendationText(asset.reason)}</span>
          <span className="mt-1 block text-steel/60">{asset.reason}</span>
        </div>
      </div>
    </article>
  );
}

function PreviewFallback({ title, helper }: { title: string; helper: string }) {
  return (
    <div className="flex h-full items-center justify-center px-4 text-center text-xs leading-5 text-steel">
      <span>
        <span className="block text-mist/82">{title}</span>
        <span className="mt-2 block text-steel/65">{helper}</span>
      </span>
    </div>
  );
}

function AssetMeta({ label, helper, value }: { label: string; helper: string; value: string }) {
  return (
    <span className="rounded border hairline bg-black/18 px-2 py-2">
      <span className="block text-[10px] uppercase tracking-[0.14em] text-steel/70">
        {label} <span className="text-steel/45">{helper}</span>
      </span>
      <span className="mt-1 block break-words text-mist/82">{value}</span>
    </span>
  );
}

function getRecommendationText(reason: string) {
  const recommendations: Record<string, string> = {
    "unsupported file type": "文件类型暂不支持，先放入暂不使用。",
    "wip/test/preview matched process": "命名包含过程、测试或预览关键词，推荐进入过程 / 测试。",
    "filename contains cover/poster/hero/thumbnail": "文件名包含封面、海报或缩略图关键词，推荐作为封面候选。",
    "video file matched main/final/render": "视频命名匹配主片、最终版或渲染关键词，推荐作为主展示媒体。",
    "video defaults to main media": "视频素材未标记为过程文件，默认推荐进入主展示媒体。",
    "image defaults to gallery": "普通图片默认进入补充展示。",
    "unable to classify": "暂时无法判断用途，先放入暂不使用。"
  };

  if (reason.startsWith("manually moved to")) {
    return "已手动移动到当前分组。";
  }

  return recommendations[reason] ?? reason;
}

function getGroupLabel(groupId: AssetGroupId) {
  return ASSET_GROUPS.find((group) => group.id === groupId)?.label ?? groupId;
}
