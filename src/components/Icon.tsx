import {
  Baby,
  Bandage,
  Building2,
  Calculator,
  ClipboardList,
  FileText,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Scan,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../config/cabinet.schema';

const ICONS: Record<IconName, LucideIcon> = {
  stethoscope: Stethoscope,
  'clipboard-list': ClipboardList,
  'heart-pulse': HeartPulse,
  scan: Scan,
  bandage: Bandage,
  syringe: Syringe,
  baby: Baby,
  'message-circle': MessageCircle,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  'map-pin': MapPin,
  phone: Phone,
  scale: Scale,
  'file-text': FileText,
  calculator: Calculator,
  'building-2': Building2,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = ICONS[name] ?? Sparkles;
  return <Component aria-hidden="true" className={className} />;
}
