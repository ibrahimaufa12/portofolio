import {
  Atom,
  Box,
  Braces,
  FileCode,
  GitBranch,
  Hexagon,
  Layers,
  Sparkles,
  Wind,
  type LucideIcon,
} from "lucide-react";

const TECH_META: Record<string, { icon: LucideIcon; role: string }> = {
  "Next.js": { icon: Layers, role: "Framework" },
  React: { icon: Atom, role: "Library" },
  TypeScript: { icon: FileCode, role: "Language" },
  "Tailwind CSS": { icon: Wind, role: "Styling" },
  JavaScript: { icon: Braces, role: "Language" },
  "Node.js": { icon: Hexagon, role: "Runtime" },
  GSAP: { icon: Sparkles, role: "Animation" },
  Motion: { icon: Sparkles, role: "Animation" },
  "Git & GitHub": { icon: GitBranch, role: "Workflow" },
};

export function techMeta(name: string): { icon: LucideIcon; role: string } {
  return TECH_META[name] ?? { icon: Box, role: "Tool" };
}
