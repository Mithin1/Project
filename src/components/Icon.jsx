import {
  CalendarDays,
  Flame,
  Leaf,
  MapPin,
  Sun,
  Users,
  UtensilsCrossed,
} from "lucide-react";

const ICONS = {
  leaf: Leaf,
  sun: Sun,
  calendar: CalendarDays,
  pin: MapPin,
  flame: Flame,
  utensils: UtensilsCrossed,
  users: Users,
};

export default function Icon({ name, ...props }) {
  const Glyph = ICONS[name] ?? Leaf;
  return <Glyph {...props} />;
}
