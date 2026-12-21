import {
  Bot,
  Building2,
  Code2,
  Cpu,
  CreditCard,
  Package,
  Palette,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Video,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/agency";

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

const ICONS = {
  trending: TrendingUp,
  code: Code2,
  cpu: Cpu,
  shopping: ShoppingBag,
  package: Package,
  bot: Bot,
  palette: Palette,
  video: Video,
  penTool: PenTool,
  creditCard: CreditCard,
  building: Building2,
  shield: ShieldCheck,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5 text-[#1A73E8]",
}: ServiceIconProps) {
  const Icon = ICONS[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
