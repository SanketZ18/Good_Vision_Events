import {
  Heart,
  Sparkles,
  Flower2,
  Cake,
  Briefcase,
  Flame,
  Compass,
  ShieldCheck,
  Layers,
  Users,
  GraduationCap,
  Gem,
  UtensilsCrossed,
  Camera,
  Music,
  Volume2,
  MonitorPlay,
  MailCheck,
  MapPinned,
  Palette,
  HeartHandshake,
  ClipboardCheck,
  UsersRound,
} from "lucide-react";

export type AppIconName =
  | "heart"
  | "sparkles"
  | "flower"
  | "cake"
  | "briefcase"
  | "flame"
  | "compass"
  | "shieldCheck"
  | "layers"
  | "users"
  | "graduationCap"
  | "gem"
  | "utensils"
  | "camera"
  | "music"
  | "volume"
  | "monitor"
  | "mail"
  | "mapPinned"
  | "palette"
  | "heartHandshake"
  | "clipboardCheck"
  | "usersRound";

export interface IconByNameProps {
  name: AppIconName;
  className?: string;
}

const ICON_MAP = {
  heart: Heart,
  sparkles: Sparkles,
  flower: Flower2,
  cake: Cake,
  briefcase: Briefcase,
  flame: Flame,
  compass: Compass,
  shieldCheck: ShieldCheck,
  layers: Layers,
  users: Users,
  graduationCap: GraduationCap,
  gem: Gem,
  utensils: UtensilsCrossed,
  camera: Camera,
  music: Music,
  volume: Volume2,
  monitor: MonitorPlay,
  mail: MailCheck,
  mapPinned: MapPinned,
  palette: Palette,
  heartHandshake: HeartHandshake,
  clipboardCheck: ClipboardCheck,
  usersRound: UsersRound,
} as const;

export function IconByName({ name, className = "h-5 w-5" }: IconByNameProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent className={className} aria-hidden="true" />;
}
