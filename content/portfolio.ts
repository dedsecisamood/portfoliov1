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
    description: "Every lab report in Bangladesh, in one record the patient owns. Explained in plain Bangla. A doctor sees the full history with one code.",
    image: { src: asset("/images/projects/ereport.webp"), alt: "The eReport prototype homepage with the patient app on a phone", width: 960, height: 600 },
    links: [
      { label: "Live prototype", href: "https://dedsecisamood.github.io/eReport/" },
      { label: "Pitch video", href: "https://www.youtube.com/watch?v=BH95jyHTRWw" },
    ],
  },
  {
    id: "ishan-fitness-house",
    name: "Ishan Fitness House",
    category: "Client site, Barishal",
    color: "blue",
    description: "A landing page that feels like walking into the gym. Push the doors open, hear the welcome, see the owner's medals.",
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
    description: "My own training system, built as an app on my phone. Six days a week, every exercise explained, food and habits tracked. One percent better, daily.",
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
    detail: "Leading business, partners and go-to-market",
    skills: ["Strategy", "SaaS model", "Pitching"],
  },
  {
    period: "Exited",
    title: "Founder",
    place: "Barishal Properties Limited",
    detail: "Built a content-first brokerage, then sold it",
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
