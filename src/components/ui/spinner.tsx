import { ActivityIndicator, Text, View, type ViewProps } from "react-native";

interface SpinnerProps extends ViewProps {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";
  size?: "sm" | "md" | "lg";
  type?: "border" | "grow";
  label?: string;
  labelClassName?: string;
  className?: string;
}

const colors = {
  primary: "#2563eb",
  secondary: "#64748b",
  success: "#16a34a",
  danger: "#dc2626",
  warning: "#ca8a04",
  info: "#0891b2",
  light: "#f1f5f9",
  dark: "#1e293b",
};

const sizes = {
  sm: 16,
  md: 28,
  lg: 40,
};

// Spinner
// Usage:
// <Spinner />
function Spinner({
  variant = "primary",
  size = "md",
  type = "border",
  label,
  labelClassName,
  className,
  ...props
}: SpinnerProps) {
  const spinnerSize = sizes[size];

  return (
    <View
      {...props}
      className={`flex-row items-center gap-2 ${className ?? ""}`}
    >
      <ActivityIndicator size={spinnerSize} color={colors[variant]} animating />

      {label && (
        <Text className={`text-slate-600 ${labelClassName ?? ""}`}>
          {label}
        </Text>
      )}
    </View>
  );
}

export default Spinner;

// Complete Usage:
//
// <Spinner />
//
// <Spinner variant="success" />
//
// <Spinner variant="danger" size="sm" />
//
// <Spinner variant="warning" size="lg" />
//
// <Spinner label="Loading..." />
//
// <Spinner variant="primary" label="Memuat data..." />
