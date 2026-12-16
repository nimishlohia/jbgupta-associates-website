import {
  ArrowUpRight,
  Award,
  Banknote,
  BarChart3,
  BookCheck,
  BookOpen,
  Briefcase,
  Coffee,
  Compass,
  Cpu,
  FileBadge,
  Film,
  Globe,
  GraduationCap,
  Heart,
  HeartHandshake,
  HeartPulse,
  Home,
  Landmark,
  Lightbulb,
  Medal,
  Mountain,
  Newspaper,
  PhoneCall,
  Receipt,
  RefreshCw,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Utensils,
} from 'lucide-react';

const ICONS = {
  ArrowUpRight,
  Award,
  Banknote,
  BarChart3,
  BookCheck,
  BookOpen,
  Briefcase,
  Coffee,
  Compass,
  Cpu,
  FileBadge,
  Film,
  Globe,
  GraduationCap,
  Heart,
  HeartHandshake,
  HeartPulse,
  Home,
  Landmark,
  Lightbulb,
  Medal,
  Mountain,
  Newspaper,
  PhoneCall,
  Receipt,
  RefreshCw,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Utensils,
};

export function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICONS[name] || ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.33.02.53-.1.2-.15.33-.29.5-.15.17-.3.38-.43.51-.14.15-.29.31-.13.6.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}
