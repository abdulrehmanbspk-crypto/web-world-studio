import {
  Code2,
  Globe,
  LayoutTemplate,
  Mail,
  Megaphone,
  Palette,
  TrendingUp,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  switch (name) {
    case "megaphone":
      return <Megaphone className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "layout":
      return <LayoutTemplate className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "mail":
      return <Mail className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
