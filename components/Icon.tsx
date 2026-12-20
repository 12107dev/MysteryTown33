import {
  Crown, Gem, Landmark, ShieldCheck, Server, Wrench, Star, Building2, Scale, Fingerprint, Eye, Radar, Search, Crosshair,
  Siren, BadgeCheck, Anchor, Zap, Swords, Shield, FileSearch, ShieldAlert, Ambulance, Globe, Car, Lock, Users, Target,
  Briefcase, Package, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Crown, Gem, Landmark, ShieldCheck, Server, Wrench, Star, Building2, Scale, Fingerprint, Eye, Radar, Search, Crosshair,
  Siren, BadgeCheck, Anchor, Zap, Swords, Shield, FileSearch, ShieldAlert, Ambulance, Globe, Car, Lock, Users, Target, Briefcase, Package,
};
export const ICON_NAMES = Object.keys(ICONS);

export function Icon({ name, className, size = 24, strokeWidth = 1.7 }: { name: string; className?: string; size?: number; strokeWidth?: number }) {
  const C = ICONS[name] ?? Shield;
  return <C className={className} size={size} strokeWidth={strokeWidth} aria-hidden />;
}
