import {
  Bot,
  Cloud,
  Code2,
  Globe,
  ShieldCheck,
  Smartphone,
  Database,
  Layout,
  Terminal,
  Cpu,
  BookOpen,
  PenTool,
  Server
} from 'lucide-react'

const ICONS = {
  Bot,
  Cloud,
  Code2,
  Globe,
  ShieldCheck,
  Smartphone,
  Database,
  Layout,
  Terminal,
  Cpu,
  BookOpen,
  PenTool,
  Server,
  'cs-basics': Terminal,
  development: Code2,
  'data-science': Database,
  design: PenTool,
  deployment: Cloud,
  career: Globe,
}

export default function CategoryIcon({ name, className = 'h-6 w-6' }) {
  // Check if name exists in ICONS directly or if it maps to a specific category key
  const Icon = ICONS[name] || ICONS[name?.toLowerCase()] || Code2
  return <Icon className={className} aria-hidden="true" />
}


