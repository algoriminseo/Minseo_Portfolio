import type { StaticImageData } from "next/image";
import { siDotnet, siMysql, siNodedotjs, siNvidia, siOpenjdk, siPython, siReact, siSpringboot } from "simple-icons";
import ngMonitoring from "../assets/projects/mes-ng-monitoring.webp";
import coturial from "../assets/projects/coturial.png";
import sam from "../assets/projects/sam.png";
import simulator from "../assets/projects/simulator.png";

export const technologyIcons = {
  "C# / .NET": siDotnet,
  "Node.js": siNodedotjs,
  MySQL: siMysql,
  React: siReact,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  Python: siPython,
  CUDA: siNvidia,
};

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: (keyof typeof technologyIcons)[];
  image: StaticImageData;
  imageAlt: string;
  caption?: string;
};

export const projects: Project[] = [
  {
    id: "mes-ng",
    title: "NG Message Monitoring",
    category: "Hyundai MOBIS MNAe / Manufacturing systems",
    description: "I built a C# monitoring tool for battery production lines. It uses an ArrayList to preserve display order and a HashSet to remove duplicate NG messages. The display refreshes sequentially over a two-minute cycle and groups messages by battery line.",
    stack: ["C# / .NET"],
    image: ngMonitoring,
    imageAlt: "MES NG message monitoring application with separate message tables for battery production lines",
  },
  {
    id: "coturial",
    title: "Coturial",
    category: "Coding education",
    description: "A learning hub for people getting started with code. I built features for browsing programming tutorials, posting questions, and reporting inappropriate content for moderator review.",
    stack: ["Node.js", "MySQL", "React"],
    image: coturial,
    imageAlt: "Coturial home page with News, Tutorials, and Q&A navigation",
  },
  {
    id: "sam",
    title: "SAM",
    category: "Academic administration",
    description: "An academic management dashboard for Stony Brook University. I integrated Fall 2025 course data, built backend APIs for degree requirements, and helped instructors manage class capacity.",
    stack: ["Java", "Spring Boot", "MySQL", "React"],
    image: sam,
    imageAlt: "SAM dashboard showing account summaries, recent overrides, and import counts",
  },
  {
    id: "spikformer",
    title: "Spikformer",
    category: "Computer vision",
    description: "A spiking neural network project for weapon detection. I prepared the dataset for training and evaluated the model, which achieved 83% average accuracy in the reported experiment.",
    stack: ["Python", "CUDA"],
    image: simulator,
    imageAlt: "Spiking neural network simulator showing a handwritten digit and a spike count chart",
    caption: "Spiking neural network simulator showing handwritten digit recognition.",
  },
];

