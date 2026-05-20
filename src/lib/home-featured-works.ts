export type HomeFeaturedWork = {
  id: string;
  number: string;
  title: string;
  description: string;
  role: string;
  tools: string[];
  tags: string[];
  status: string;
  year: string;
  format: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const HOME_FEATURED_WORKS: HomeFeaturedWork[] = [
  {
    id: "automotive-hmi",
    number: "01",
    title: "车载 HMI 与汽车视觉",
    description: "面向座舱、移动体验与高端汽车叙事的电影化界面视觉研究。",
    role: "Visual Direction / HMI Concept",
    tools: ["Cinema 4D", "Octane", "After Effects", "AI-assisted workflow"],
    tags: ["Automotive HMI", "Interface", "Cockpit"],
    status: "精选研究",
    year: "2026",
    format: "Automotive HMI / Visual Direction",
    href: "/works/automotive-hmi-3d-works",
    image: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
    imageAlt: "Automotive HMI dashboard visual study"
  },
  {
    id: "ai-cg-motion",
    number: "02",
    title: "AI 辅助三维动效",
    description: "围绕镜头节奏、合成参考与可控 CG 输出建立的动效导演画面。",
    role: "Motion Direction / CG Lookdev",
    tools: ["AI reference workflow", "Cinema 4D", "Octane", "Compositing"],
    tags: ["AI + CG Workflow", "Motion Direction", "Cinematic Frames"],
    status: "进行中",
    year: "2026",
    format: "AI-assisted CG Motion",
    href: "/works/commercial-3d-motion-works",
    image: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
    imageAlt: "Commercial CG motion brand opener visual"
  },
  {
    id: "product-film",
    number: "03",
    title: "产品影像与高端 CG",
    description: "以灯光、材质、镜头运动与节奏组织产品叙事的高完成度 CG 影像。",
    role: "3D Motion / Product Film",
    tools: ["Cinema 4D", "Octane", "After Effects", "Camera animation"],
    tags: ["Product Storytelling", "Lighting", "Materials"],
    status: "作品集就绪",
    year: "2026",
    format: "Product Film / High-end CG",
    href: "/works/commercial-3d-motion-works/commercial-motion-brand-opener",
    image: "/images/commercial-motion/MR_Main_0300.png",
    imageAlt: "High-end commercial CG product film frame"
  },
  {
    id: "visual-research",
    number: "04",
    title: "视觉研究与实验方向",
    description: "面向图像系统、氛围 CG 与风格化表达的 look development 和视觉语言研究。",
    role: "Visual Research / Look Development",
    tools: ["CG lookdev", "Image system", "Material study", "AI-assisted references"],
    tags: ["Visual Language", "Look Development", "Image System"],
    status: "精选研究",
    year: "2026",
    format: "Visual Research / Experimental Direction",
    href: "/works/personal-3d-explorations",
    image: "/images/personal-3d/personal-3d-material-study-cover.jpg.jpg",
    imageAlt: "Personal 3D material and visual research study"
  }
];
