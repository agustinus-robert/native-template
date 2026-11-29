import { Pressable, Text, type PressableProps } from "react-native";

interface Props extends PressableProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark"
    | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  textClassName?: string;
}

const variants = {
  primary: "bg-blue-600",
  secondary: "bg-gray-600",
  success: "bg-green-600",
  danger: "bg-red-600",
  warning: "bg-yellow-400",
  info: "bg-cyan-500",
  light: "bg-gray-100",
  dark: "bg-gray-900",
  outline: "bg-transparent border border-blue-600",
};

const sizes = {
  sm: "px-3 py-1.5",
  md: "px-4 py-2",
  lg: "px-5 py-3",
};

// Button
// Usage:
// <Button onPress={() => console.log("Clicked")}>Submit</Button>

export default function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  className,
  textClassName,
  ...props
}: Props) {
  const textColor =
    variant === "warning" || variant === "light"
      ? "text-gray-900"
      : variant === "outline"
        ? "text-blue-600"
        : "text-white";

  const content =
    typeof children === "string" || typeof children === "number" ? (
      <Text className={`${textColor} font-medium ${textClassName ?? ""}`}>
        {children}
      </Text>
    ) : (
      children
    );

  return (
    <Pressable
      {...props}
      disabled={disabled}
      accessibilityRole="button"
      className={`items-center justify-center rounded-md ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-50" : ""} ${className ?? ""}`}
    >
      {content}
    </Pressable>
  );
}

// Complete Usage:
//
// <Button onPress={() => console.log("Primary")}>
//     Primary
// </Button>
//
// <Button variant="success" size="lg" onPress={() => {}}>
//     Success
// </Button>
//
// <Button variant="danger" size="sm" onPress={() => {}}>
//     Delete
// </Button>
//
// <Button variant="outline" onPress={() => {}}>
//     Cancel
// </Button>
//
// <Button disabled onPress={() => {}}>
//     Disabled
// </Button>
//
// <Button textClassName="text-lg font-bold">
//     Custom Text
// </Button>
