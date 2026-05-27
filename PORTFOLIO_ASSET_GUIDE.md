# Morgan Portfolio Asset Guide

本指南用于整理 `morgan-portfolio-v1` 的最终展示素材。Portfolio 主站只读取已经筛选、压缩、命名清楚的静态素材，不负责素材管理、拖拽编排、上传、JSON 编辑器或自动识别。

## 放置原则

- 首页主视觉放在 `public/portfolio/01_home_首页主视觉/`
- 首页精选项目缩略图放在 `public/portfolio/02_selected_精选项目缩略图/`
- 作品详情页主图放在 `public/portfolio/03_projects_项目详情素材/`
- 作品详情页附图、过程图、细节图放在 `public/portfolio/04_gallery_附图与过程图/`
- 压缩后的短视频预览放在 `public/portfolio/05_video_轻量视频预览/`
- 轻量 GIF 或动效预览放在 `public/portfolio/06_gif_轻量动效预览/`
- 暂时不用但可能以后会用的素材放在 `public/portfolio/90_archive_暂不使用/`

## 重要边界

- 原始大文件不要直接放进 `public` 或 Git。
- 原始大文件可以先放在项目外部，例如 `H:\Project_Morgan\portfolio-assets-staging`。
- Portfolio 不读取外部 staging 目录。
- Asset Organizer 可以用于素材整理，但 Portfolio 主站不接入 Asset Organizer。
- 网站最终只读取 `public/portfolio` 内的最终精选素材。

## 视频与 GIF

- 面试版只使用压缩后的短视频预览。
- 视频优先使用 `mp4` 或 `webm`。
- GIF 只适合很短、很轻的动效预览。
- 如果 GIF 很大，优先转成 mp4。
- 视频文件建议放：`public/portfolio/05_video_轻量视频预览/`
- GIF 文件建议放：`public/portfolio/06_gif_轻量动效预览/`

## 命名规范

推荐格式：

```text
project-slug_role_001_description.ext
```

示例：

```text
automotive-hmi_cover_001_cockpit.jpg
automotive-hmi_hero_001_dashboard.jpg
ai-cg-motion_gallery_001_styleframe.jpg
product-cg_video_001_motion-preview.mp4
visual-research_process_001_node-graph.png
```

要求：

- 使用小写英文。
- 空格使用 hyphen。
- 编号使用 `001` / `002` / `003`。
- 不要使用“最终版”“新新新”“改2”这类命名。
- 中文文件名可以用于临时整理，但进入 `public/portfolio` 的最终文件建议使用英文 slug。

## 当前静态映射

静态素材接口位于：

```text
src/lib/portfolio-assets.ts
```

后续每个项目整理完成后，将最终主图、缩略图、gallery、视频预览路径写入这个文件。它是作品页未来读取素材的统一入口，不是 CMS，也不是后台系统。
