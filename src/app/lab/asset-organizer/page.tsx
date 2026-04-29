import type { Metadata } from "next";
import { AssetOrganizerClient } from "@/components/asset-organizer/AssetOrganizerClient";

export const metadata: Metadata = {
  title: "作品集资产整理器 | Morgan Lab",
  description: "用于整理图片、视频与项目素材的本地作品集资产工具。"
};

export default function AssetOrganizerPage() {
  return <AssetOrganizerClient />;
}
