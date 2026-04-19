export type WorkItem = {
  title: string;
  description: string;
  tags: string[];
  cover: string;
  type: "film" | "gif" | "image" | "process";
};

export type WorkCategory = {
  slug: string;
  title: string;
  titleCn: string;
  deck: string;
  description: string;
  cover: string;
  hero: string;
  accent: string;
  focus: string[];
  works: WorkItem[];
};

export const site = {
  name: "Morgan",
  role: "3D Motion Director / AI-native Visual Creator",
  identity:
    "以三维动效和高完成度视觉为基础，正在转向 AI 赋能的导演型数字创作者。",
  email: "hello@morgan.studio",
  socials: [
    { label: "ArtStation", href: "#" },
    { label: "Behance", href: "#" },
    { label: "Vimeo", href: "#" },
    { label: "LinkedIn", href: "#" }
  ]
};

export const categories: WorkCategory[] = [
  {
    slug: "personal-3d-explorations",
    title: "Personal 3D Explorations",
    titleCn: "个人三维练习总览",
    deck: "材质、灯光、镜头语言和形式感的持续训练。",
    description:
      "用于收纳个人三维练习、视觉实验和基础审美训练。这里更接近作者的视觉语法库，强调材质判断、空间秩序、镜头控制和气质稳定性。",
    cover: "/media/personal-cover.svg",
    hero: "/media/personal-hero.svg",
    accent: "signal",
    focus: ["Material Study", "Lighting", "Camera Language", "Form Research"],
    works: [
      {
        title: "Obsidian Surface Study",
        description: "黑曜石质感、边缘高光和低照度镜头的组合练习。",
        tags: ["Material", "Lookdev", "Still"],
        cover: "/media/personal-cover.svg",
        type: "image"
      },
      {
        title: "Silent Lens Loop",
        description: "以慢速镜头运动测试体块、留黑和视觉呼吸。",
        tags: ["Motion", "Camera", "Loop"],
        cover: "/media/personal-hero.svg",
        type: "gif"
      },
      {
        title: "Chrome Artifact",
        description: "金属、透明材质和冷色边缘光的短片段实验。",
        tags: ["Lighting", "CG", "Process"],
        cover: "/media/commercial-cover.svg",
        type: "process"
      }
    ]
  },
  {
    slug: "arknights-3d-works",
    title: "Arknights 3D Works",
    titleCn: "《明日方舟》项目三维产出内容",
    deck: "围绕 IP 气质、风格适配和视觉表达的三维产出。",
    description:
      "用于展示《明日方舟》相关三维内容，重点不是简单还原，而是理解 IP 的工业感、克制叙事和角色氛围，并把它转译成可交付的视觉片段。",
    cover: "/media/arknights-cover.svg",
    hero: "/media/arknights-hero.svg",
    accent: "ember",
    focus: ["IP Understanding", "Style Match", "Visual Adaptation", "Delivery"],
    works: [
      {
        title: "Rhodes Island Device",
        description: "围绕设备、屏幕、警示光构建的世界观氛围片段。",
        tags: ["IP", "Hard Surface", "Motion"],
        cover: "/media/arknights-cover.svg",
        type: "film"
      },
      {
        title: "Operator Signal Frame",
        description: "角色登场前的 UI 与三维空间衔接测试。",
        tags: ["UI Motion", "Trailer", "Style"],
        cover: "/media/arknights-hero.svg",
        type: "gif"
      },
      {
        title: "Containment Light Test",
        description: "冷光环境、烟雾层次和镜头压迫感的过程记录。",
        tags: ["Lighting", "Atmosphere", "Process"],
        cover: "/media/automotive-cover.svg",
        type: "process"
      }
    ]
  },
  {
    slug: "commercial-3d-motion-works",
    title: "Commercial 3D Motion Works",
    titleCn: "三维动效类商业作品合集",
    deck: "面向商业传播的视觉执行、节奏控制和交付能力。",
    description:
      "用于展示品牌、产品、发布会和广告类三维动效工作。页面强调成熟执行、跨行业适配和结果导向，同时保留少量制作拆解入口。",
    cover: "/media/commercial-cover.svg",
    hero: "/media/commercial-hero.svg",
    accent: "signal",
    focus: ["Campaign Visual", "Motion System", "Delivery", "Art Direction"],
    works: [
      {
        title: "Launch Film Frames",
        description: "为产品发布设计的高对比镜头组与关键视觉帧。",
        tags: ["Commercial", "Film", "Key Visual"],
        cover: "/media/commercial-cover.svg",
        type: "film"
      },
      {
        title: "Modular Motion Pack",
        description: "可复用的品牌动效语言，用于多平台内容输出。",
        tags: ["Motion Kit", "Brand", "System"],
        cover: "/media/commercial-hero.svg",
        type: "gif"
      },
      {
        title: "Texture Delivery Board",
        description: "材质、灯光和输出规格的过程汇总区占位。",
        tags: ["Process", "Lookdev", "Delivery"],
        cover: "/media/personal-cover.svg",
        type: "process"
      }
    ]
  },
  {
    slug: "automotive-hmi-3d-works",
    title: "Automotive HMI 3D Works",
    titleCn: "车企 HMI 三维内容合集",
    deck: "面向车机、座舱和智能驾驶表达的三维视觉积累。",
    description:
      "用于展示车企 HMI 方向的三维内容，强调系统化表达、技术信息的视觉转译、汽车场景理解，以及在高约束项目中的稳定交付。",
    cover: "/media/automotive-cover.svg",
    hero: "/media/automotive-hero.svg",
    accent: "signal",
    focus: ["HMI", "Automotive", "System Visual", "Realtime Thinking"],
    works: [
      {
        title: "Smart Cockpit Motion",
        description: "座舱界面的三维转场、信息层级和环境光效测试。",
        tags: ["HMI", "Cockpit", "Motion"],
        cover: "/media/automotive-cover.svg",
        type: "film"
      },
      {
        title: "ADAS Scenario Visual",
        description: "辅助驾驶信息在空间中的层级表达与动效节奏。",
        tags: ["ADAS", "System", "Visualization"],
        cover: "/media/automotive-hero.svg",
        type: "gif"
      },
      {
        title: "Interface Material Board",
        description: "车机视觉材质、玻璃层和发光状态的过程占位。",
        tags: ["Process", "Material", "Interface"],
        cover: "/media/arknights-cover.svg",
        type: "process"
      }
    ]
  }
];

export const featuredWorks = [
  categories[1].works[0],
  categories[2].works[0],
  categories[3].works[1]
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
