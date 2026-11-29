import { Text, type TextProps } from "react-native";

interface Props extends TextProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";
  className?: string;
}

const variants = {
  primary: "bg-blue-600 text-white",
  secondary: "bg-gray-600 text-white",
  success: "bg-green-600 text-white",
  danger: "bg-red-600 text-white",
  warning: "bg-yellow-400 text-gray-900",
  info: "bg-cyan-500 text-white",
  light: "bg-gray-100 text-gray-900",
  dark: "bg-gray-900 text-white",
};

// Badge
// Usage:
// <Badge variant="success">
//     Active
// </Badge>
export default function Badge({
  children,
  variant = "primary",
  className,
  ...props
}: Props) {
  return (
    <Text
      {...props}
      className={`self-start overflow-hidden rounded px-2 py-1 text-xs font-semibold ${variants[variant]} ${className ?? ""}`}
    >
      {children}
    </Text>
  );
}

// Complete Usage:
//
// <Badge>Primary</Badge>
//
// <Badge variant="success">
//     Active
// </Badge>
//
// <Badge variant="danger">
//     Inactive
// </Badge>
//
// <Badge variant="warning">
//     Pending
// </Badge>
//
// <Badge variant="info" className="rounded-full">
//     Information
// </Badge>
