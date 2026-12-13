import type { ReactNode } from "react";
import {
  SiReact,
  SiLaravel,
  SiNodedotjs,
  SiGithub,
  SiFigma,
  SiCanvas,
  SiKotlin,
  SiAndroidstudio,
  SiLighthouse,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import {
  Workflow,
  Database,
  Network,
  ShieldCheck,
  Wrench,
  FileSpreadsheet,
  BookOpen,
  ClipboardList,
  GitBranch,
  Code2,
} from "lucide-react";

export const skillItemIconMap: Record<string, ReactNode> = {
  "Use Case": <Workflow className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "DFD": <GitBranch className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "ERD": <Database className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "Flowchart": <Workflow className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "Draw.io": <GitBranch className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "PlantUML": <Code2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "Agile": <ClipboardList className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "Dokumentasi Sistem": <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "React.js": <SiReact className="h-3.5 w-3.5 shrink-0 text-[#61DAFB]" />,
  "Laravel": <SiLaravel className="h-3.5 w-3.5 shrink-0 text-[#FF2D20]" />,
  "Node.js": <SiNodedotjs className="h-3.5 w-3.5 shrink-0 text-[#339933]" />,
  "Git / GitHub": (
    <SiGithub className="h-3.5 w-3.5 shrink-0 text-neutral-900 dark:text-neutral-100" />
  ),
  "VS Code": <VscCode className="h-3.5 w-3.5 shrink-0 text-[#007ACC]" />,
  "Lighthouse": <SiLighthouse className="h-3.5 w-3.5 shrink-0 text-[#F44B21]" />,
  "Kotlin": <SiKotlin className="h-3.5 w-3.5 shrink-0 text-[#7F52FF]" />,
  "Android Studio": (
    <SiAndroidstudio className="h-3.5 w-3.5 shrink-0 text-[#3DDC84]" />
  ),
  "Figma": <SiFigma className="h-3.5 w-3.5 shrink-0 text-[#F24E1E]" />,
  "Canva": <SiCanvas className="h-3.5 w-3.5 shrink-0 text-[#00C4CC]" />,
  "Dasar Jaringan Komputer": (
    <Network className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
  ),
  "Troubleshooting Hardware / Software": (
    <Wrench className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
  ),
  "Analisis Keamanan Siber": (
    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
  ),
  "Microsoft Word / Excel": (
    <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
  ),
  "Mendeley": <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
  "Administrasi Kesekretariatan": (
    <ClipboardList className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
  ),
};

export const skillIconMap = skillItemIconMap;