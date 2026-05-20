export type HomeFeaturedWork = {
  id: string;
  number: string;
  title: string;
  titleLines: string[];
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
    title: "\u8f66\u8f7d HMI \u4e0e\u6c7d\u8f66\u89c6\u89c9",
    titleLines: ["\u8f66\u8f7d HMI", "\u4e0e\u6c7d\u8f66\u89c6\u89c9"],
    description: "\u9762\u5411\u5ea7\u8231\u3001\u79fb\u52a8\u4f53\u9a8c\u4e0e\u9ad8\u7aef\u6c7d\u8f66\u53d9\u4e8b\u7684\u7535\u5f71\u5316\u754c\u9762\u89c6\u89c9\u7814\u7a76\u3002",
    role: "Visual Direction / HMI Concept",
    tools: ["Cinema 4D", "Octane", "After Effects", "AI-assisted workflow"],
    tags: ["Automotive HMI", "Interface", "Cockpit"],
    status: "\u7cbe\u9009\u7814\u7a76",
    year: "2026",
    format: "Automotive HMI / Visual Direction",
    href: "/works/automotive-hmi-3d-works",
    image: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
    imageAlt: "Automotive HMI dashboard visual study"
  },
  {
    id: "ai-cg-motion",
    number: "02",
    title: "AI \u8f85\u52a9\u4e09\u7ef4\u52a8\u6548",
    titleLines: ["AI \u8f85\u52a9\u4e09\u7ef4\u52a8\u6548"],
    description: "\u56f4\u7ed5\u955c\u5934\u8282\u594f\u3001\u5408\u6210\u53c2\u8003\u4e0e\u53ef\u63a7 CG \u8f93\u51fa\u5efa\u7acb\u7684\u52a8\u6548\u5bfc\u6f14\u753b\u9762\u3002",
    role: "Motion Direction / CG Lookdev",
    tools: ["AI reference workflow", "Cinema 4D", "Octane", "Compositing"],
    tags: ["AI + CG Workflow", "Motion Direction", "Cinematic Frames"],
    status: "\u8fdb\u884c\u4e2d",
    year: "2026",
    format: "AI-assisted CG Motion",
    href: "/works/commercial-3d-motion-works",
    image: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
    imageAlt: "Commercial CG motion brand opener visual"
  },
  {
    id: "product-film",
    number: "03",
    title: "\u4ea7\u54c1\u5f71\u50cf\u4e0e\u9ad8\u7aef CG",
    titleLines: ["\u4ea7\u54c1\u5f71\u50cf\u4e0e\u9ad8\u7aef CG"],
    description: "\u4ee5\u706f\u5149\u3001\u6750\u8d28\u3001\u955c\u5934\u8fd0\u52a8\u4e0e\u8282\u594f\u7ec4\u7ec7\u4ea7\u54c1\u53d9\u4e8b\u7684\u9ad8\u5b8c\u6210\u5ea6 CG \u5f71\u50cf\u3002",
    role: "3D Motion / Product Film",
    tools: ["Cinema 4D", "Octane", "After Effects", "Camera animation"],
    tags: ["Product Storytelling", "Lighting", "Materials"],
    status: "\u4f5c\u54c1\u96c6\u5c31\u7eea",
    year: "2026",
    format: "Product Film / High-end CG",
    href: "/works/commercial-3d-motion-works/commercial-motion-brand-opener",
    image: "/images/commercial-motion/MR_Main_0300.png",
    imageAlt: "High-end commercial CG product film frame"
  },
  {
    id: "visual-research",
    number: "04",
    title: "\u89c6\u89c9\u7814\u7a76\u4e0e\u5b9e\u9a8c\u65b9\u5411",
    titleLines: ["\u89c6\u89c9\u7814\u7a76\u4e0e\u5b9e\u9a8c\u65b9\u5411"],
    description: "\u9762\u5411\u56fe\u50cf\u7cfb\u7edf\u3001\u6c1b\u56f4 CG \u4e0e\u98ce\u683c\u5316\u8868\u8fbe\u7684 look development \u548c\u89c6\u89c9\u8bed\u8a00\u7814\u7a76\u3002",
    role: "Visual Research / Look Development",
    tools: ["CG lookdev", "Image system", "Material study", "AI-assisted references"],
    tags: ["Visual Language", "Look Development", "Image System"],
    status: "\u7cbe\u9009\u7814\u7a76",
    year: "2026",
    format: "Visual Research / Experimental Direction",
    href: "/works/personal-3d-explorations",
    image: "/images/personal-3d/personal-3d-material-study-cover.jpg.jpg",
    imageAlt: "Personal 3D material and visual research study"
  }
];
