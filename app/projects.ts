import type { StaticImageData } from "next/image";
import ngMonitoring from "../assets/projects/mes-ng-monitoring.webp";
import coturial from "../assets/projects/coturial.png";
import sam from "../assets/projects/sam.png";
import simulator from "../assets/projects/simulator.png";

export const technologyLogos = {
  "C# / .NET": "/technology/csharp.svg",
  "Node.js": "/technology/nodejs.svg",
  MySQL: "/technology/mysql.svg",
  React: "/technology/react.svg",
  Java: "/technology/java.svg",
  "Spring Boot": "/technology/spring.svg",
  Python: "/technology/python.svg",
  CUDA: "/technology/nvidia.svg",
};

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  contributions: string[];
  stack: (keyof typeof technologyLogos)[];
  image: StaticImageData;
  imageAlt: string;
  caption?: string;
};

export const projects: Project[] = [
  {
    id: "mes-ng",
    title: "NG Message Monitoring",
    category: "Hyundai MOBIS MNAe / Manufacturing systems",
    description: "A desktop dashboard for monitoring NG messages on hybrid and electric vehicle battery production lines.",
    contributions: [
      "Preserved message order with an ArrayList and removed duplicates with a HashSet.",
      "Built a sequential refresh cycle that updates the display over two minutes.",
      "Grouped NG messages by battery line so operators can see where a problem occurred.",
    ],
    stack: ["C# / .NET"],
    image: ngMonitoring,
    imageAlt: "MES NG message monitoring application with separate message tables for battery production lines",
  },
  {
    id: "coturial",
    title: "Coturial",
    category: "Coding education",
    description: "A learning hub that brings programming tutorials and community Q&A together.",
    contributions: [
      "Built the flow for browsing programming tutorials and posting questions.",
      "Added a reporting workflow so moderators could review inappropriate posts.",
    ],
    stack: ["Node.js", "MySQL", "React"],
    image: coturial,
    imageAlt: "Coturial home page with News, Tutorials, and Q&A navigation",
  },
  {
    id: "sam",
    title: "SAM",
    category: "Academic administration",
    description: "An academic administration dashboard for Stony Brook University.",
    contributions: [
      "Integrated Fall 2025 course data into the dashboard.",
      "Built backend APIs for degree requirements and helped instructors manage class capacity.",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "React"],
    image: sam,
    imageAlt: "SAM dashboard showing account summaries, recent overrides, and import counts",
  },
  {
    id: "spikformer",
    title: "Spikformer",
    category: "Computer vision",
    description: "A computer vision experiment evaluating a spiking neural network for weapon detection.",
    contributions: [
      "Prepared the dataset for training and evaluated the model.",
      "Measured 83% average accuracy in the reported experiment.",
    ],
    stack: ["Python", "CUDA"],
    image: simulator,
    imageAlt: "Spiking neural network simulator showing a handwritten digit and a spike count chart",
    caption: "Spiking neural network simulator showing handwritten digit recognition.",
  },
];

