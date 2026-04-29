export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
};

export type PortfolioEntry = {
  title: string;
  description: string;
  coverImage: string;
  videoUrl: string;
  tags: string[];
  sortOrder: number;
  status: "live" | "coming-soon";
  projectSlug?: string;
  detailHref?: string;
  role?: string;
  summary?: string;
  statement?: string;
  responsibilities?: string[];
  gallery?: ProjectMedia[];
};

export type WorkCategory = {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  heroImage: string;
  videoUrl: string;
  tags: string[];
  sortOrder: number;
  focusLine: string;
  statusNote?: string;
  works: PortfolioEntry[];
};

export const site = {
  name: "Morgan",
  role: "3D Motion / Automotive HMI / AI-assisted Visual Workflow",
  identity:
    "以三维动效、车载 HMI 与高完成度视觉表达为核心，持续探索 AI 辅助创作流程中的导演型工作方式。",
  heroMedia: {
    src: "/videos/automotive-hmi/automotive-hmi-dashboard-main.mp4",
    poster: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
    alt: "Automotive HMI Dashboard hero reel"
  },
  email: "hello@morgan.studio",
  location: "Shanghai / Remote",
  socials: [
    { label: "ArtStation", href: "" },
    { label: "Behance", href: "" },
    { label: "Vimeo", href: "" },
    { label: "LinkedIn", href: "" }
  ]
};

export const categories: WorkCategory[] = [
  {
    slug: "personal-3d-explorations",
    title: "个人三维视觉练习",
    subtitle: "Personal 3D Explorations",
    shortDescription: "围绕材质、灯光、构图和镜头语言展开的个人视觉训练与形式探索。",
    description:
      "这一板块用于集中整理个人三维练习、视觉实验和基础审美训练。内容重点放在结果画面、短循环和关键帧展示，同时保留少量过程痕迹，便于呈现材质判断、灯光控制、空间秩序和镜头语言的持续积累。",
    coverImage: "/images/personal-3d/personal-3d-material-study-cover.jpg.jpg",
    heroImage: "/images/personal-3d/personal-3d-material-study-05.jpg.jpg",
    videoUrl: "/videos/personal-3d/personal-3d-material-study-main.mp4",
    tags: ["个人练习", "材质", "灯光", "镜头语言"],
    sortOrder: 40,
    focusLine: "Material / Lighting / Camera language",
    statusNote: "持续收录材质、灯光、构图与镜头语言相关的个人三维探索。",
    works: [
      {
        title: "Personal 3D Material Study",
        description: "Personal 3D study focused on material response, low-key lighting and controlled camera language.",
        coverImage: "/images/personal-3d/personal-3d-material-study-cover.jpg.jpg",
        videoUrl: "/videos/personal-3d/personal-3d-material-study-main.mp4",
        tags: ["Material", "Lighting", "Lookdev"],
        sortOrder: 10,
        status: "live" as const,
        projectSlug: "personal-3d-material-study",
        detailHref: "/works/personal-3d-explorations/personal-3d-material-study",
        role: "个人项目 / 视觉方向 / 三维表现 / 灯光与镜头",
        summary:
          "一组以材质、灯光和镜头语言为核心的个人三维练习，用来验证画面气质、空间秩序和低照度环境中的视觉完成度。",
        gallery: [
          {
            type: "video" as const,
            src: "/videos/personal-3d/personal-3d-material-study-main.mp4",
            alt: "Personal 3D Material Study main video"
          },
          {
            type: "image" as const,
            src: "/images/personal-3d/personal-3d-material-study-05.jpg.jpg",
            alt: "Personal 3D Material Study still 05"
          },
          {
            type: "image" as const,
            src: "/images/personal-3d/personal-3d-material-study-03.jpg.jpg",
            alt: "Personal 3D Material Study still 03"
          }
        ]
      },
      {
        title: "Additional Material Study Frames",
        description: "A focused frame set extending the material study through additional stills, lighting variations and camera tests.",
        coverImage: "/images/personal-3d/personal-3d-material-study-04.jpg.jpg",
        videoUrl: "/videos/personal-3d/personal-3d-material-study-03.mp4",
        tags: ["Frame Set", "Lighting", "Camera Tests"],
        sortOrder: 20,
        status: "coming-soon" as const
      }
    ]
  },
  {
    slug: "arknights-3d-works",
    title: "《明日方舟》三维视觉",
    subtitle: "Arknights 3D Works",
    shortDescription: "围绕 IP 气质、工业场景与视觉氛围展开的三维内容表达。",
    description:
      "这一板块用于归档《明日方舟》相关的三维视觉内容。页面重点呈现最终画面和成片片段，并通过简短标签说明 IP 理解、风格适配、镜头表达和交付方向，避免做成过长的项目拆解页。",
    coverImage: "/images/arknights/arknights-scene-study-cover.jpg.jpg",
    heroImage: "/images/arknights/arknights-scene-study-main.jpg",
    videoUrl: "/videos/arknights/arknights-scene-study-main.mp4",
    tags: ["明日方舟", "IP 适配", "三维视觉", "氛围表达"],
    sortOrder: 30,
    focusLine: "IP adaptation / Scene study / Atmosphere",
    statusNote: "围绕 IP 气质、工业场景与镜头氛围展开的三维视觉表达。",
    works: [
      {
        title: "Arknights Scene Study",
        description: "IP-based 3D scene study shaped around industrial atmosphere, cinematic framing and visual worldbuilding.",
        coverImage: "/images/arknights/arknights-scene-study-cover.jpg.jpg",
        videoUrl: "/videos/arknights/arknights-scene-study-main.mp4",
        tags: ["IP", "Scene", "3D Motion"],
        sortOrder: 10,
        status: "live" as const,
        projectSlug: "arknights-scene-study",
        detailHref: "/works/arknights-3d-works/arknights-scene-study",
        role: "视觉方向 / 三维场景表现 / 氛围与镜头 / 风格适配",
        summary:
          "围绕《明日方舟》相关场景气质展开的三维视觉研究，重点呈现工业感、空间压迫感、氛围控制与 IP 风格适配。",
        statement: "以三维场景氛围和镜头表达回应 IP 气质的视觉研究项目。",
        responsibilities: ["视觉方向", "三维场景表现", "镜头与氛围控制", "风格适配"],
        gallery: [
          {
            type: "video" as const,
            src: "/videos/arknights/arknights-scene-study-main.mp4",
            alt: "Arknights Scene Study main video"
          },
          {
            type: "image" as const,
            src: "/images/arknights/arknights-scene-study-main.jpg",
            alt: "Arknights Scene Study main still"
          },
          {
            type: "image" as const,
            src: "/images/arknights/V02.jpg",
            alt: "Arknights Scene Study supporting still"
          },
          {
            type: "image" as const,
            src: "/images/arknights/V06.jpg",
            alt: "Arknights Scene Study environment still"
          }
        ]
      },
      {
        title: "Arknights Additional Clips",
        description: "Additional scene and motion explorations around IP atmosphere, character-adjacent moments and industrial visual language.",
        coverImage: "/images/arknights/V18.jpg",
        videoUrl: "/videos/arknights/sc_03_动画_Main.mp4",
        tags: ["Scene Study", "Motion Clips", "Atmosphere"],
        sortOrder: 20,
        status: "coming-soon" as const
      }
    ]
  },
  {
    slug: "commercial-3d-motion-works",
    title: "商业三维动效",
    subtitle: "Commercial 3D Motion Works",
    shortDescription: "面向品牌传播、产品展示与视觉开场场景的三维动效作品。",
    description:
      "这一板块用于展示三维动效类商业项目。内容以最终交付效果、关键视觉帧和短片段为主，强调视觉执行、节奏控制、项目适配和稳定交付能力。后续可以继续按客户、行业或项目类型扩展。",
    coverImage: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
    heroImage: "/images/commercial-motion/MR_Main_0300.png",
    videoUrl: "/videos/commercial-motion/commercial-motion-brand-opener-main.mp4",
    tags: ["商业动效", "品牌视觉", "产品影片", "交付能力"],
    sortOrder: 10,
    focusLine: "Commercial motion / Brand visuals / 3D execution",
    statusNote: "面向品牌传播、产品展示与视觉开场场景的三维动效作品。",
    works: [
      {
        title: "Commercial Motion Brand Opener",
        description: "Brand-oriented 3D motion piece focused on rhythm, atmosphere and high-fidelity visual execution.",
        coverImage: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
        videoUrl: "/videos/commercial-motion/commercial-motion-brand-opener-main.mp4",
        tags: ["Brand", "Motion", "Main Video"],
        sortOrder: 10,
        status: "live" as const,
        projectSlug: "commercial-motion-brand-opener",
        detailHref: "/works/commercial-3d-motion-works/commercial-motion-brand-opener",
        role: "视觉方向 / 三维动效执行 / 关键帧与镜头节奏",
        summary:
          "面向品牌传播与视觉开场场景的三维动效项目，重点呈现画面完成度、节奏控制与适配商业传播的视觉执行能力。",
        statement: "面向品牌传播场景的三维动效开场项目，强调画面完成度与节奏控制。",
        responsibilities: ["视觉方向", "三维动效执行", "关键帧设计", "镜头节奏控制"],
        gallery: [
          {
            type: "video" as const,
            src: "/videos/commercial-motion/commercial-motion-brand-opener-main.mp4",
            alt: "Commercial Motion Brand Opener main video"
          },
          {
            type: "image" as const,
            src: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
            alt: "Commercial Motion Brand Opener cover"
          },
          {
            type: "image" as const,
            src: "/images/commercial-motion/MR_Main_0300.png",
            alt: "Commercial Motion Brand Opener supporting still"
          },
          {
            type: "image" as const,
            src: "/images/commercial-motion/SC_27_DeMain_0029.png",
            alt: "Commercial Motion Brand Opener key visual still"
          }
        ]
      },
      {
        title: "MR / Box Series",
        description: "A commercial motion series exploring product rhythm, object reveals and polished campaign-oriented visual frames.",
        coverImage: "/images/commercial-motion/MR_Main_0300.png",
        videoUrl: "/videos/commercial-motion/MR_4K.mp4",
        tags: ["Commercial", "Product Motion", "Key Visuals"],
        sortOrder: 20,
        status: "coming-soon" as const
      }
    ]
  },
  {
    slug: "automotive-hmi-3d-works",
    title: "车载 HMI 三维视觉",
    subtitle: "Automotive HMI 3D Works",
    shortDescription: "围绕车载界面、智能座舱与驾驶信息表达的三维视觉内容。",
    description:
      "这一板块用于展示车企 HMI 方向的三维内容积累。内容强调专业深度、信息层级、系统化表达和汽车场景理解，适合承载座舱视觉、ADAS 场景、车机动效和三维界面资产。",
    coverImage: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
    heroImage: "/images/automotive-hmi/12.25_ CID - Home screen default.png",
    videoUrl: "/videos/automotive-hmi/automotive-hmi-dashboard-main.mp4",
    tags: ["车企 HMI", "智能座舱", "ADAS", "系统化表达"],
    sortOrder: 20,
    focusLine: "Automotive HMI / Interface motion / System visuals",
    statusNote: "围绕车载界面、智能座舱与驾驶信息表达的三维视觉内容。",
    works: [
      {
        title: "Automotive HMI Dashboard",
        description: "Automotive HMI study exploring dashboard motion, interface hierarchy and spatial feedback for in-car experiences.",
        coverImage: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
        videoUrl: "/videos/automotive-hmi/automotive-hmi-dashboard-main.mp4",
        tags: ["Dashboard", "HMI", "Main Video"],
        sortOrder: 10,
        status: "live" as const,
        projectSlug: "automotive-hmi-dashboard",
        detailHref: "/works/automotive-hmi-3d-works/automotive-hmi-dashboard",
        role: "HMI 视觉表现 / 界面状态设计 / 三维动效整合",
        summary:
          "聚焦仪表与中控视觉表达的 HMI 项目，强调界面层级、状态反馈、空间感与适用于车载场景的稳定视觉节奏。",
        statement: "围绕仪表与中控界面展开的 HMI 三维表现项目，强调系统感与信息层级。",
        responsibilities: ["HMI 视觉表现", "界面状态设计", "三维动效整合", "车载场景适配"],
        gallery: [
          {
            type: "video" as const,
            src: "/videos/automotive-hmi/automotive-hmi-dashboard-main.mp4",
            alt: "Automotive HMI Dashboard main video"
          },
          {
            type: "image" as const,
            src: "/images/automotive-hmi/12.25_ CID - Home screen default.png",
            alt: "Automotive HMI Dashboard home screen"
          },
          {
            type: "image" as const,
            src: "/images/automotive-hmi/12.25_ CID - Home screen default-1.png",
            alt: "Automotive HMI Dashboard alternate home screen"
          },
          {
            type: "image" as const,
            src: "/images/automotive-hmi/10_02_02_02_normal_Main_0000 (00000).png",
            alt: "Automotive HMI Dashboard supporting interface still"
          }
        ]
      },
      {
        title: "Vehicle Interface Studies",
        description: "Vehicle interface studies focused on dashboard states, cockpit visuals and spatial UI expression for automotive contexts.",
        coverImage: "/images/automotive-hmi/Taycan.png",
        videoUrl: "/videos/automotive-hmi/Panamera_SWB_Turbo_PHE_0526.mp4",
        tags: ["Vehicle UI", "Cockpit", "Interface Study"],
        sortOrder: 20,
        status: "coming-soon" as const
      }
    ]
  }
].sort((a, b) => a.sortOrder - b.sortOrder);

export const homeCategoryOrder = [
  "commercial-3d-motion-works",
  "automotive-hmi-3d-works",
  "arknights-3d-works",
  "personal-3d-explorations"
];

export const homeCategories = homeCategoryOrder
  .map((slug) => categories.find((category) => category.slug === slug))
  .filter((category): category is WorkCategory => Boolean(category));

export const featuredWorks: PortfolioEntry[] = [
  categories
    .find((category) => category.slug === "commercial-3d-motion-works")
    ?.works.find((work) => work.status === "live"),
  categories
    .find((category) => category.slug === "automotive-hmi-3d-works")
    ?.works.find((work) => work.status === "live"),
  categories
    .find((category) => category.slug === "arknights-3d-works")
    ?.works.find((work) => work.status === "live")
].filter((work): work is PortfolioEntry => Boolean(work));

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProject(categorySlug: string, projectSlug: string) {
  const category = getCategory(categorySlug);

  if (!category) {
    return null;
  }

  const project = category.works.find((work) => work.projectSlug === projectSlug);

  if (!project) {
    return null;
  }

  return {
    category,
    project
  };
}

export function getLiveProjectParams() {
  return categories.flatMap((category) =>
    category.works
      .filter((work) => work.status === "live" && work.projectSlug)
      .map((work) => ({
        slug: category.slug,
        project: work.projectSlug as string
      }))
  );
}
