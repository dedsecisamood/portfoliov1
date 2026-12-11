import { asset } from "./asset";

export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Abdullah Al Siam",
  email: "siamabdullah.work@gmail.com",
  github: "https://github.com/dedsecisamood",
  linkedin: "https://www.linkedin.com/in/siamisatwork/",
  facebook: "https://www.facebook.com/siamisamood/",
  instagram: "https://www.instagram.com/siamisamood/",
};

export const portrait = {
  src: asset("/images/siam-seated.webp"),
  alt: "Abdullah Al Siam sitting in a black office chair, playing with a yo-yo",
  width: 1146,
  height: 1372,
};

export const projects: readonly Project[] = [
  {
    id: "ereport",
    name: "eReport",
    category: "Health-tech, co-founder",
    color: "yellow",
    description: "Every lab report in Bangladesh, in one record the patient owns. Explained in plain Bangla. One code gives a doctor the full history.",
    image: { src: asset("/images/projects/ereport.webp"), alt: "The eReport prototype homepage with the patient app on a phone", width: 960, height: 600 },
    links: [
      { label: "Live prototype", href: "https://dedsecisamood.github.io/eReport/" },
      { label: "Pitch video", href: "https://www.youtube.com/watch?v=BH95jyHTRWw" },
    ],
  },
  {
    id: "ishan-fitness-house",
    name: "Ishan Fitness House",
    category: "Client site",
    color: "blue",
    description: "A gym site that hits like walking through the doors. Push them open, hear the welcome, see the medals.",
    image: { src: asset("/images/projects/ishan-fitness-house.webp"), alt: "The Ishan Fitness House landing page with its push-to-enter doors", width: 960, height: 600 },
    links: [
      { label: "Live site", href: "https://dedsecisamood.github.io/ishanfitnesshouse/" },
      { label: "Source", href: "https://github.com/dedsecisamood/ishanfitnesshouse" },
    ],
  },
  {
    id: "better-1-percent",
    name: "Better 1%",
    category: "Personal app",
    color: "accent",
    description: "The system I train with, built into an app on my phone. Six days a week. Every set logged. One percent better, every day.",
    image: { src: asset("/images/projects/better-1-percent.webp"), alt: "The Better 1% landing page with the training app on a phone", width: 960, height: 600 },
    links: [
      { label: "Live app", href: "https://dedsecisamood.github.io/siams-fitness/" },
      { label: "Source", href: "https://github.com/dedsecisamood/siams-fitness" },
    ],
  },
];

export const experience = [
  {
    period: "Now",
    title: "Co-Founder",
    place: "eReport",
    detail: "Product, partners and go-to-market",
    skills: ["Strategy", "SaaS model", "Pitching"],
  },
  {
    period: "Exited",
    title: "Founder",
    place: "Barishal Properties Limited",
    detail: "Built a content-first brokerage. Then sold it.",
    skills: ["Team lead", "CRM", "Sales"],
  },
  {
    period: "2M+ views",
    title: "Founder & Head of Content",
    place: "Hello Studios",
    detail: "Organic campaigns for local brands",
    skills: ["Content", "Ads", "Websites"],
  },
] as const;
