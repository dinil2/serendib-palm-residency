import {
  Wifi,
  Car,
  Flame,
  Coffee,
  Clock,
  Wind,
  Plane,
  Utensils,
  Bell,
  Shirt,
  Zap,
  Shield,
  Sun,
  Compass,
  Banknote,
  Briefcase,
  Tv,
  Lock,
  Snowflake,
  CupSoda,
  MapPin,
  Sparkles,
  Users,
  BedDouble,
  Maximize2,
  Mountain,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '@/types/hotel.types';

const ICON_MAP: Record<IconName, React.ComponentType<LucideProps>> = {
  wifi: Wifi,
  car: Car,
  flame: Flame,
  coffee: Coffee,
  clock: Clock,
  wind: Wind,
  plane: Plane,
  utensils: Utensils,
  bell: Bell,
  shirt: Shirt,
  zap: Zap,
  shield: Shield,
  sun: Sun,
  compass: Compass,
  banknote: Banknote,
  briefcase: Briefcase,
  tv: Tv,
  lock: Lock,
  snowflake: Snowflake,
  cup: CupSoda,
  'map-pin': MapPin,
  sparkles: Sparkles,
  users: Users,
  bed: BedDouble,
  maximize: Maximize2,
  mountain: Mountain,
};

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = ICON_MAP[name];
  return <Component aria-hidden="true" {...props} />;
}
