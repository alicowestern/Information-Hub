import {
  Bot,
  Cloud,
  Code2,
  Globe,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

const ICONS = {
  Bot,
  Cloud,
  Code2,
  Globe,
  ShieldCheck,
  Smartphone,
}

export default function CategoryIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICONS[name] || Code2
  return <Icon className={className} aria-hidden="true" />
}


