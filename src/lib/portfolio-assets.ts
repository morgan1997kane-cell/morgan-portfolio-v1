export type PortfolioAssetProject = {
  slug: string;
  titleZh: string;
  titleEn: string;
  category: string;
  coverImage: string;
  heroImage: string;
  gallery: string[];
  videoPreview: string | null;
  gifPreview: string | null;
  tags: string[];
  role: string;
  tools: string[];
  status: string;
};

export const PORTFOLIO_PROJECTS: PortfolioAssetProject[] = [
  {
    slug: "automotive-hmi",
    titleZh: "车载 HMI 与汽车视觉",
    titleEn: "Automotive HMI / Visual Direction",
    category: "HMI",
    coverImage: "/portfolio/02_selected_精选项目缩略图/automotive-hmi_cover_001_cockpit.jpg",
    heroImage: "/portfolio/03_projects_项目详情素材/automotive-hmi/automotive-hmi_hero_001_dashboard.jpg",
    gallery: ["/portfolio/04_gallery_附图与过程图/automotive-hmi/automotive-hmi_gallery_001_interface.jpg"],
    videoPreview: "/portfolio/05_video_轻量视频预览/automotive-hmi_preview_001.mp4",
    gifPreview: null,
    tags: ["HMI", "CG", "Automotive"],
    role: "Visual Direction / HMI Concept",
    tools: ["Cinema 4D", "Octane", "After Effects"],
    status: "Selected Study"
  },
  {
    slug: "ai-cg-motion",
    titleZh: "AI 辅助三维动效",
    titleEn: "AI-assisted 3D Motion",
    category: "Motion",
    coverImage: "/portfolio/02_selected_精选项目缩略图/ai-cg-motion_cover_001_styleframe.jpg",
    heroImage: "/portfolio/03_projects_项目详情素材/ai-cg-motion/ai-cg-motion_hero_001_motion-frame.jpg",
    gallery: ["/portfolio/04_gallery_附图与过程图/ai-cg-motion/ai-cg-motion_gallery_001_styleframe.jpg"],
    videoPreview: "/portfolio/05_video_轻量视频预览/ai-cg-motion_preview_001.mp4",
    gifPreview: null,
    tags: ["AI + CG", "Motion", "Look Development"],
    role: "Motion Direction / CG Lookdev",
    tools: ["AI reference workflow", "Cinema 4D", "Octane", "Compositing"],
    status: "In Progress"
  },
  {
    slug: "product-cg",
    titleZh: "产品影像与高端 CG",
    titleEn: "Product Film / High-end CG",
    category: "Product",
    coverImage: "/portfolio/02_selected_精选项目缩略图/product-cg_cover_001_material.jpg",
    heroImage: "/portfolio/03_projects_项目详情素材/product-cg/product-cg_hero_001_lighting.jpg",
    gallery: ["/portfolio/04_gallery_附图与过程图/product-cg/product-cg_gallery_001_detail.jpg"],
    videoPreview: "/portfolio/05_video_轻量视频预览/product-cg_loop_001.mp4",
    gifPreview: null,
    tags: ["Product Film", "Lighting", "Materials"],
    role: "3D Motion / Product Film",
    tools: ["Cinema 4D", "Octane", "After Effects", "Camera animation"],
    status: "Portfolio Ready"
  },
  {
    slug: "visual-research",
    titleZh: "视觉研究与实验方向",
    titleEn: "Visual Research / Experimental Direction",
    category: "Research",
    coverImage: "/portfolio/02_selected_精选项目缩略图/visual-research_cover_001_lookdev.jpg",
    heroImage: "/portfolio/03_projects_项目详情素材/visual-research/visual-research_hero_001_image-system.jpg",
    gallery: ["/portfolio/04_gallery_附图与过程图/visual-research/visual-research_process_001_node-graph.png"],
    videoPreview: null,
    gifPreview: "/portfolio/06_gif_轻量动效预览/visual-research_process_001.gif",
    tags: ["Visual Research", "Image System", "Experimental Look"],
    role: "Visual Research / Look Development",
    tools: ["CG lookdev", "Image system", "Material study", "AI-assisted references"],
    status: "Selected Study"
  }
];
