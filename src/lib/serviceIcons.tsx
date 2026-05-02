import {
  Bath, Scissors, Hand, Sparkles, Stethoscope, Syringe, Pill, ShieldPlus,
  Hospital, Scan, Droplets, Activity, Ear, Smile, ShoppingBag,
} from 'lucide-react';
import type { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  bath: Bath,
  scissors: Scissors,
  hand: Hand,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  syringe: Syringe,
  pill: Pill,
  'shield-plus': ShieldPlus,
  hospital: Hospital,
  scan: Scan,
  droplets: Droplets,
  activity: Activity,
  ear: Ear,
  smile: Smile,
  'shopping-bag': ShoppingBag,
};

export function getServiceIcon(name: string): ComponentType<{ className?: string }> {
  return iconMap[name] ?? Sparkles;
}
