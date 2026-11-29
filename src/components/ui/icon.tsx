import type { LucideIcon } from "lucide-react-native";
import { View, type ViewProps } from "react-native";

interface IconProps extends Omit<ViewProps, "children"> {
  icon: LucideIcon;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

// Icon
// Usage:
// <Icon icon={Home} />
export default function Icon({
  icon: IconComponent,
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  className,
  ...props
}: IconProps) {
  return (
    <View
      {...props}
      className={`items-center justify-center ${className ?? ""}`}
    >
      <IconComponent size={size} color={color} strokeWidth={strokeWidth} />
    </View>
  );
}

// Complete Usage:
//
// import { Home, User, Settings } from "lucide-react-native";
//
// <Icon icon={Home} />
// <Icon icon={User} size={32} />
// <Icon icon={Settings} color="#2563eb" />
// <Icon icon={Home} size={20} strokeWidth={1.5} />
