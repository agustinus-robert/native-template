import { Text, View, type ViewProps } from "react-native";

interface ProgressProps extends ViewProps {
  value: number;
  max?: number;
  variant?: "primary" | "success" | "danger" | "warning" | "info";
  striped?: boolean;
  animated?: boolean;
  showLabel?: boolean;
  height?: number;
  className?: string;
  barClassName?: string;
  labelClassName?: string;
}

const variants = {
  primary: "bg-blue-600",
  success: "bg-green-600",
  danger: "bg-red-600",
  warning: "bg-yellow-400",
  info: "bg-cyan-600",
};

// Progress
// Usage:
// <Progress value={70} />
function Progress({
  value,
  max = 100,
  variant = "primary",
  striped = false,
  animated = false,
  showLabel = false,
  height = 16,
  className,
  barClassName,
  labelClassName,
  ...props
}: ProgressProps) {
  const percentage =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  const barColor = variants[variant];

  return (
    <View
      {...props}
      className={`w-full overflow-hidden rounded-full bg-slate-200 ${className ?? ""}`}
      style={[{ height }, props.style]}
    >
      <View
        className={`h-full items-center justify-center rounded-full ${barColor} ${
          striped ? "border border-white/20" : ""
        } ${barClassName ?? ""}`}
        style={{ width: `${percentage}%` }}
      >
        {showLabel && percentage > 0 && (
          <Text
            className={`text-xs font-semibold ${
              variant === "warning" ? "text-slate-900" : "text-white"
            } ${labelClassName ?? ""}`}
          >
            {Math.round(percentage)}%
          </Text>
        )}
      </View>
    </View>
  );
}

// Progress.Stack
// Usage:
// <Progress.Stack>
//   <Progress value={40} variant="success" />
//   <Progress value={30} variant="warning" />
//   <Progress value={30} variant="danger" />
// </Progress.Stack>
interface ProgressStackProps extends ViewProps {
  children: React.ReactNode;
  height?: number;
  className?: string;
}

function ProgressStack({
  children,
  height = 16,
  className,
  ...props
}: ProgressStackProps) {
  return (
    <View
      {...props}
      className={`w-full flex-row overflow-hidden rounded-full bg-slate-200 ${className ?? ""}`}
      style={[{ height }, props.style]}
    >
      {children}
    </View>
  );
}

Progress.Stack = ProgressStack;

export default Progress;

// Complete Usage:
//
// <Progress value={70} />
//
// <Progress value={80} variant="success" />
//
// <Progress value={45} variant="warning" showLabel />
//
// <Progress value={30} variant="danger" height={24} showLabel />
//
// <Progress value={65} striped />
//
// <Progress.Stack>
//   <View className="h-full bg-green-600" style={{ width: "40%" }} />
//   <View className="h-full bg-yellow-400" style={{ width: "30%" }} />
//   <View className="h-full bg-red-600" style={{ width: "30%" }} />
// </Progress.Stack>
