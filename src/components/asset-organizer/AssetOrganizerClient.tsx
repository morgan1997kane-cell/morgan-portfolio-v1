"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FileDropzone } from "./FileDropzone";
import { GroupColumn } from "./GroupColumn";
import { JsonPreview } from "./JsonPreview";
import { ProjectInfoForm } from "./ProjectInfoForm";
import { buildProjectJson } from "@/lib/asset-organizer/json";
import { ASSET_GROUPS, classifyAsset, slugifyTitle } from "@/lib/asset-organizer/rules";
import type {
  AssetGroupId,
  GroupedAssetIds,
  OrganizedAsset,
  ProjectInfo,
  SavedOrganizerState
} from "@/lib/asset-organizer/types";

const STORAGE_KEY = "morgan-portfolio-asset-organizer-v2";

const EMPTY_GROUPS: GroupedAssetIds = {
  cover: [],
  mainMedia: [],
  gallery: [],
  process: [],
  unused: []
};

const INITIAL_PROJECT_INFO: ProjectInfo = {
  title: "Untitled Project",
  slug: "untitled-project",
  category: "unsorted",
  note: ""
};

export function AssetOrganizerClient() {
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>(INITIAL_PROJECT_INFO);
  const [assets, setAssets] = useState<OrganizedAsset[]>([]);
  const [groupedAssetIds, setGroupedAssetIds] = useState<GroupedAssetIds>(EMPTY_GROUPS);
  const [draggedAssetId, setDraggedAssetId] = useState<string | null>(null);
  const [hasSavedState, setHasSavedState] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState("");
  const objectUrlsRef = useRef(new Set<string>());

  useEffect(() => {
    const savedState = readSavedState();

    if (savedState) {
      setHasSavedState(true);
      setSavedAt(savedState.savedAt);
    }

    return () => {
      objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
      objectUrlsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (!actionMessage) {
      return;
    }

    const timer = window.setTimeout(() => setActionMessage(""), 3200);

    return () => window.clearTimeout(timer);
  }, [actionMessage]);

  const projectJson = useMemo(
    () => buildProjectJson(projectInfo, assets, groupedAssetIds),
    [assets, groupedAssetIds, projectInfo]
  );

  const assetsById = useMemo(() => new Map(assets.map((asset) => [asset.id, asset])), [assets]);
  const hasCurrentProjectData = assets.length > 0 || !isInitialProjectInfo(projectInfo);

  const handleProjectInfoChange = (nextProjectInfo: ProjectInfo) => {
    setProjectInfo((current) => ({
      ...nextProjectInfo,
      slug:
        current.slug === "untitled-project" || current.slug === slugifyTitle(current.title)
          ? slugifyTitle(nextProjectInfo.title)
          : nextProjectInfo.slug
    }));
  };

  const handleFilesSelected = (files: File[]) => {
    const nextAssets = files.map((file) => {
      const classified = classifyAsset(file);
      const objectUrl = classified.kind === "unsupported" ? null : URL.createObjectURL(file);

      if (objectUrl) {
        objectUrlsRef.current.add(objectUrl);
      }

      return {
        id: createAssetId(file),
        originalName: file.name,
        type: classified.kind,
        mimeType: file.type || "unknown",
        extension: classified.extension,
        size: file.size,
        objectUrl,
        group: classified.group,
        reason: classified.reason
      };
    });

    setAssets((current) => [...current, ...nextAssets]);
    setGroupedAssetIds((current) => {
      const nextGroups = cloneGroups(current);

      nextAssets.forEach((asset) => {
        nextGroups[asset.group] = [...nextGroups[asset.group], asset.id];
      });

      return nextGroups;
    });
  };

  const moveAsset = (assetId: string, targetGroup: AssetGroupId, beforeAssetId?: string) => {
    setGroupedAssetIds((current) => {
      const nextGroups = cloneGroups(current);

      ASSET_GROUPS.forEach((group) => {
        nextGroups[group.id] = nextGroups[group.id].filter((id) => id !== assetId);
      });

      const targetIds = nextGroups[targetGroup];
      const targetIndex = beforeAssetId ? targetIds.indexOf(beforeAssetId) : -1;

      if (targetIndex >= 0) {
        targetIds.splice(targetIndex, 0, assetId);
      } else {
        targetIds.push(assetId);
      }

      return nextGroups;
    });

    setAssets((current) =>
      current.map((asset) =>
        asset.id === assetId
          ? {
              ...asset,
              group: targetGroup,
              reason: asset.group === targetGroup ? asset.reason : `manually moved to ${getGroupLabel(targetGroup)}`
            }
          : asset
      )
    );
    setDraggedAssetId(null);
  };

  const removeAsset = (assetId: string) => {
    const asset = assetsById.get(assetId);

    if (asset?.objectUrl) {
      URL.revokeObjectURL(asset.objectUrl);
      objectUrlsRef.current.delete(asset.objectUrl);
    }

    setAssets((current) => current.filter((item) => item.id !== assetId));
    setGroupedAssetIds((current) => {
      const nextGroups = cloneGroups(current);

      ASSET_GROUPS.forEach((group) => {
        nextGroups[group.id] = nextGroups[group.id].filter((id) => id !== assetId);
      });

      return nextGroups;
    });
  };

  const saveCurrentState = () => {
    const savedState: SavedOrganizerState = {
      version: 2,
      savedAt: new Date().toISOString(),
      projectInfo,
      assets: assets.map(({ objectUrl, ...asset }) => asset),
      groupedAssetIds
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    setHasSavedState(true);
    setSavedAt(savedState.savedAt);
    setActionMessage("已保存当前整理 / Current organization saved");
  };

  const restoreSavedState = () => {
    const savedState = readSavedState();

    if (!savedState) {
      setActionMessage("没有找到本地保存记录 / No saved state found");
      setHasSavedState(false);
      setSavedAt(null);
      return;
    }

    revokeObjectUrls();
    setProjectInfo(savedState.projectInfo);
    setAssets(savedState.assets.map((asset) => ({ ...asset, objectUrl: null })));
    setGroupedAssetIds(savedState.groupedAssetIds);
    setDraggedAssetId(null);
    setHasSavedState(true);
    setSavedAt(savedState.savedAt);
    setActionMessage("已恢复元数据；预览文件需要重新导入 / Metadata restored; previews need re-import");
  };

  const clearCurrentProject = () => {
    revokeObjectUrls();
    setProjectInfo(INITIAL_PROJECT_INFO);
    setAssets([]);
    setGroupedAssetIds(EMPTY_GROUPS);
    setDraggedAssetId(null);
    setActionMessage("已清空当前项目 / Current project cleared");
  };

  const revokeObjectUrls = () => {
    objectUrlsRef.current.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
    objectUrlsRef.current.clear();
  };

  return (
    <main className="pt-16 md:pt-[4.5rem]">
      <section className="mx-auto max-w-[96rem] px-5 py-10 md:px-8 md:py-14">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-signal">Lab / Asset Organizer</p>
            <h1 className="mt-4 max-w-5xl text-4xl font-semibold leading-tight text-mist md:text-6xl">
              作品集资产整理器
            </h1>
            <p className="mt-3 text-sm uppercase tracking-[0.22em] text-steel">Portfolio Asset Organizer v0.2</p>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-mist/86 md:text-base">
              用于整理混乱的图片、视频与项目素材，快速生成作品集可读取的项目结构。
              <span className="mt-2 block text-steel">Organize raw media into portfolio-ready structure.</span>
            </p>
          </div>
          <div className="rounded-lg border hairline bg-graphite/46 p-4 text-sm leading-7 text-steel">
            <span className="text-mist/86">当前版本只在浏览器中临时整理素材，不会真实移动、删除或重命名你的本地文件。</span>
            <span className="mt-2 block">No real files are moved, deleted, or renamed.</span>
          </div>
        </div>

        <div className="space-y-6">
          {hasSavedState ? (
            <section className="rounded-lg border border-signal/24 bg-signal/[0.055] p-4 text-sm leading-7 text-steel">
              <span className="text-mist">检测到本地保存记录，可以恢复上次整理。</span>
              <span className="ml-0 block text-xs uppercase tracking-[0.16em] text-steel/75 md:ml-2 md:inline">
                Saved locally {savedAt ? formatSavedAt(savedAt) : ""}
              </span>
            </section>
          ) : null}

          <ProjectInfoForm onChange={handleProjectInfoChange} value={projectInfo} />
          <FileDropzone onFilesSelected={handleFilesSelected} />
        </div>

        <section className="mt-8 rounded-lg border hairline bg-graphite/35 p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-sm leading-7 text-steel">
              <p className="text-mist">{assets.length} 个素材在本地会话中</p>
              <p className="text-xs uppercase tracking-[0.16em] text-steel/75">assets in local session</p>
              <p className="mt-2 text-xs leading-6 text-steel/80">
                保存只记录元数据、分组和排序；刷新后真实预览文件需要重新导入。
                <span className="block">File previews are not persisted after refresh.</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="interactive-button rounded-md border hairline px-4 py-2 text-sm text-mist" onClick={saveCurrentState} type="button">
                保存当前整理 <span className="ml-1 text-xs text-steel/70">Save</span>
              </button>
              <button
                className="interactive-button rounded-md border hairline px-4 py-2 text-sm text-mist disabled:cursor-not-allowed disabled:opacity-40"
                disabled={!hasSavedState}
                onClick={restoreSavedState}
                type="button"
              >
                恢复上次整理 <span className="ml-1 text-xs text-steel/70">Restore</span>
              </button>
              <button
                className="interactive-button rounded-md border hairline px-4 py-2 text-sm text-mist disabled:cursor-not-allowed disabled:opacity-40"
                disabled={!hasCurrentProjectData}
                onClick={clearCurrentProject}
                type="button"
              >
                清空当前项目 <span className="ml-1 text-xs text-steel/70">Clear</span>
              </button>
            </div>
          </div>
          {actionMessage ? (
            <p className="mt-4 rounded-md border hairline bg-black/22 px-3 py-2 text-sm text-mist">{actionMessage}</p>
          ) : null}
        </section>

        <section className="mt-8 grid gap-4 xl:grid-cols-5">
          {ASSET_GROUPS.map((group) => {
            const groupAssets = groupedAssetIds[group.id]
              .map((assetId) => assetsById.get(assetId))
              .filter((asset): asset is OrganizedAsset => Boolean(asset));

            return (
              <GroupColumn
                assets={groupAssets}
                group={group}
                key={group.id}
                onCardDragStart={setDraggedAssetId}
                onDropBefore={(targetAssetId) => {
                  if (draggedAssetId && draggedAssetId !== targetAssetId) {
                    moveAsset(draggedAssetId, group.id, targetAssetId);
                  }
                }}
                onDropToGroup={() => {
                  if (draggedAssetId) {
                    moveAsset(draggedAssetId, group.id);
                  }
                }}
                onRemoveAsset={removeAsset}
              />
            );
          })}
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.72fr_1fr]">
          <section className="rounded-lg border hairline bg-graphite/35 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-steel">规则栈 / Rule Stack</p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-steel">
              <p>
                封面候选优先识别包含 cover、poster、hero、thumbnail 或 thumb 的图片。
                <span className="block text-xs text-steel/70">Cover prefers image filenames with cover-related tokens.</span>
              </p>
              <p>
                主展示媒体优先识别包含 main、final、edit、render、showreel 或 film 的视频。
                <span className="block text-xs text-steel/70">Main Media prefers primary video and render naming.</span>
              </p>
              <p>
                过程 / 测试会捕捉 test、wip、preview、draft、temp、process、layout、clay、wire、viewport。
                <span className="block text-xs text-steel/70">Process catches WIP, draft and viewport material.</span>
              </p>
              <p>
                普通图片进入补充展示，暂时无法判断或不支持的文件进入暂不使用。
                <span className="block text-xs text-steel/70">Gallery receives regular images; unclear files go to Unused.</span>
              </p>
            </div>
          </section>
          <JsonPreview onActionComplete={setActionMessage} slug={projectInfo.slug} value={projectJson} />
        </div>
      </section>
    </main>
  );
}

function cloneGroups(groups: GroupedAssetIds): GroupedAssetIds {
  return {
    cover: [...groups.cover],
    mainMedia: [...groups.mainMedia],
    gallery: [...groups.gallery],
    process: [...groups.process],
    unused: [...groups.unused]
  };
}

function createAssetId(file: File) {
  const randomId = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now());

  return `${file.name}-${file.size}-${file.lastModified}-${randomId}`;
}

function readSavedState(): SavedOrganizerState | null {
  try {
    const rawState = localStorage.getItem(STORAGE_KEY);

    if (!rawState) {
      return null;
    }

    const parsedState = JSON.parse(rawState) as SavedOrganizerState;

    if (parsedState.version !== 2 || !parsedState.projectInfo || !parsedState.groupedAssetIds) {
      return null;
    }

    return parsedState;
  } catch {
    return null;
  }
}

function formatSavedAt(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

function getGroupLabel(groupId: AssetGroupId) {
  return ASSET_GROUPS.find((group) => group.id === groupId)?.label ?? groupId;
}

function isInitialProjectInfo(projectInfo: ProjectInfo) {
  return (
    projectInfo.title === INITIAL_PROJECT_INFO.title &&
    projectInfo.slug === INITIAL_PROJECT_INFO.slug &&
    projectInfo.category === INITIAL_PROJECT_INFO.category &&
    projectInfo.note === INITIAL_PROJECT_INFO.note
  );
}
