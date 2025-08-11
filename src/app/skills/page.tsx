import { SkillCard } from "@/components/ui/skill-card";
import {
  Braces,
  FileCode2,
  Atom,
  Database,
  Flame,
  Droplets,
  Server,
  Cloud,
  GitFork,
  Terminal,
  Code,
  Wind,
  BrainCircuit,
  PencilRuler,
  Pen,
} from "lucide-react";

const skills = [
  {
    name: "JavaScript",
    icon: <Braces />,
  },
  {
    name: "TypeScript",
    icon: <FileCode2 />,
  },
  {
    name: "React",
    icon: <Atom />,
  },
  {
    name: "Next.js",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-10"
      >
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: <Database />,
  },
  {
    name: "Python",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-10"
      >
        <path d="M12 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        <path d="M18 13a6 6 0 0 1-6-6h-4a2 2 0 0 1-2-2V3" />
        <path d="M12 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        <path d="M6 11a6 6 0 0 1 6 6h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    name: "Django",
    icon: <Server />,
  },
  {
    name: "PostgreSQL",
    icon: <Database />,
  },
  {
    name: "Supabase",
    icon: <Droplets />,
  },
  {
    name: "Firebase",
    icon: <Flame />,
  },
  {
    name: "AWS",
    icon: <Cloud />,
  },
  {
    name: "Git",
    icon: <GitFork />,
  },
  {
    name: "VSCode",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-10"
      >
        <path d="M21 6V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V6C3 4.89543 3.89543 4 5 4H19C20.1046 4 21 4.89543 21 6Z" />
        <path d="M9 9L6 12L9 15" />
        <path d="M13 15H18" />
      </svg>
    ),
  },
  {
    name: "Linux",
    icon: <Terminal />,
  },
  {
    name: "HTML",
    icon: <Code />,
  },
  {
    name: "CSS",
    icon: <Wind />,
  },
  {
    name: "Genkit",
    icon: <BrainCircuit />,
  },
  {
    name: "WordPress",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-10 w-10"
      >
        <path d="M12 12C12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12" />
        <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" />
        <path d="M7 12L10 6L11.5 10L13 7L14.5 12L12 18L7 12Z" />
      </svg>
    ),
  },
  {
    name: "Canva",
    icon: <PencilRuler />,
  },
  {
    name: "Figma",
    icon: <Pen />,
  },
];

export default function SkillsPage() {
  return (
    <div>
      <h1 className="mb-8 text-center text-3xl font-bold tracking-tight font-headline">
        My Tech Stack
      </h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-8">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </div>
  );
}
