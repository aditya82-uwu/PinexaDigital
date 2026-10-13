import { Search, Megaphone, Share2, PenTool, Mail, Code2, ShoppingBag, ShieldCheck, type LucideIcon } from "lucide-react";
import type { ServiceIcon as ServiceIconKey } from "@/lib/services-data";

const icons: Record<ServiceIconKey, LucideIcon> = {
  search: Search,
  megaphone: Megaphone,
  share: Share2,
  pen: PenTool,
  mail: Mail,
  code: Code2,
  cart: ShoppingBag,
  shield: ShieldCheck,
};

export function serviceIcon(key: ServiceIconKey): LucideIcon {
  return icons[key];
}
