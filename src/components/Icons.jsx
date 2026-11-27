
import {
  Flame,
  Dumbbell,
  Scale,
  Salad,
  TrendingUp,
  MapPin,
  Pill,
  Zap,
  Target,
  ClipboardList,
  ArrowRight,
  ArrowDown,
  Sun,
  Moon,
} from "lucide-react";

function createIcon(IconComponent) {
  function SharedIcon({ size = 24, ...props }) {
    return (
      <IconComponent
        size={size}
        strokeWidth={1.6}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  }

  return SharedIcon;
}

export const IconFlame = createIcon(Flame);
export const IconDumbbell = createIcon(Dumbbell);
export const IconScale = createIcon(Scale);
export const IconSalad = createIcon(Salad);
export const IconTrend = createIcon(TrendingUp);
export const IconLocation = createIcon(MapPin);
export const IconPill = createIcon(Pill);
export const IconBolt = createIcon(Zap);
export const IconTarget = createIcon(Target);
export const IconClipboard = createIcon(ClipboardList);
export const IconArrowRight = createIcon(ArrowRight);
export const IconArrowDown = createIcon(ArrowDown);
export const IconSun = createIcon(Sun);
export const IconMoon = createIcon(Moon);
