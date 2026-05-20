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
    title: "Automotive HMI / Visual Direction",
    description: "Cinematic interface studies for cockpit, mobility and high-end automotive storytelling.",
    role: "Visual Direction / HMI Concept",
    tools: ["Cinema 4D", "Octane", "After Effects", "AI-assisted workflow"],
    tags: ["Automotive HMI", "Interface", "Cockpit"],
    status: "Selected Study",
    year: "2026",
    format: "Cinematic HMI study",
    href: "/works/automotive-hmi-3d-works",
    image: "/images/automotive-hmi/automotive-hmi-dashboard-cover.jpg.png",
    imageAlt: "Automotive HMI dashboard visual study"
  },
  {
    id: "ai-cg-motion",
    number: "02",
    title: "AI-assisted CG Motion",
    description: "Motion direction frames shaped around cinematic pacing, synthetic references and controlled CG output.",
    role: "Motion Direction / CG Lookdev",
    tools: ["AI reference workflow", "Cinema 4D", "Octane", "Compositing"],
    tags: ["AI + CG Workflow", "Motion Direction", "Cinematic Frames"],
    status: "In Progress",
    year: "2026",
    format: "Motion direction frames",
    href: "/works/commercial-3d-motion-works",
    image: "/images/commercial-motion/commercial-motion-brand-opener-cover.jpg",
    imageAlt: "Commercial CG motion brand opener visual"
  },
  {
    id: "product-film",
    number: "03",
    title: "Product Film / High-end CG",
    description: "Product storytelling with lighting, material behavior, camera movement and premium visual rhythm.",
    role: "3D Motion / Product Film",
    tools: ["Cinema 4D", "Octane", "After Effects", "Camera animation"],
    tags: ["Product Storytelling", "Lighting", "Materials"],
    status: "Portfolio Ready",
    year: "2026",
    format: "Product film system",
    href: "/works/commercial-3d-motion-works/commercial-motion-brand-opener",
    image: "/images/commercial-motion/MR_Main_0300.png",
    imageAlt: "High-end commercial CG product film frame"
  },
  {
    id: "visual-research",
    number: "04",
    title: "Visual Research / Experimental Direction",
    description: "Look development and visual language studies for image systems, atmospheric CG and stylized direction.",
    role: "Visual Research / Look Development",
    tools: ["CG lookdev", "Image system", "Material study", "AI-assisted references"],
    tags: ["Visual Language", "Look Development", "Image System"],
    status: "Selected Study",
    year: "2026",
    format: "Visual research board",
    href: "/works/personal-3d-explorations",
    image: "/images/personal-3d/personal-3d-material-study-cover.jpg.jpg",
    imageAlt: "Personal 3D material and visual research study"
  }
];
