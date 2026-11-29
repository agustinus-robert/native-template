import {
  Pressable,
  Text,
  View,
  type PressableProps,
  type ViewProps,
} from "react-native";

interface ListGroupProps extends ViewProps {
  children: React.ReactNode;
  flush?: boolean;
  className?: string;
}

interface ListGroupItemProps extends Omit<PressableProps, "children"> {
  children: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  variant?: "primary" | "success" | "danger" | "warning" | "info";
  className?: string;
  textClassName?: string;
}

const variants = {
  primary: "bg-blue-600 border-blue-600",
  success: "bg-green-600 border-green-600",
  danger: "bg-red-600 border-red-600",
  warning: "bg-yellow-400 border-yellow-400",
  info: "bg-cyan-600 border-cyan-600",
};

// ListGroup
// Usage:
// <ListGroup>
//   <ListGroup.Item>Home</ListGroup.Item>
//   <ListGroup.Item>Profile</ListGroup.Item>
// </ListGroup>
function ListGroup({
  children,
  flush = false,
  className,
  ...props
}: ListGroupProps) {
  return (
    <View
      {...props}
      className={`overflow-hidden border border-slate-300 ${
        flush ? "border-x-0 rounded-none" : "rounded-md"
      } ${className ?? ""}`}
    >
      {children}
    </View>
  );
}

// ListGroup.Item
// Usage:
// <ListGroup.Item active>Profile</ListGroup.Item>
function ListGroupItem({
  children,
  active = false,
  disabled = false,
  variant,
  className,
  textClassName,
  ...props
}: ListGroupItemProps) {
  const isActive = active || !!variant;

  const activeClass = variant
    ? variants[variant]
    : "bg-blue-600 border-blue-600";

  const activeTextClass =
    variant === "warning" ? "text-slate-900" : "text-white";

  return (
    <Pressable
      {...props}
      disabled={disabled}
      className={`flex-row items-center border-b border-slate-200 px-4 py-3 ${
        isActive ? activeClass : "bg-white"
      } ${disabled ? "opacity-50" : ""} ${className ?? ""}`}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text
          className={`${
            isActive ? activeTextClass : "text-slate-800"
          } ${textClassName ?? ""}`}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

ListGroup.Item = ListGroupItem;

export default ListGroup;

// Complete Usage:
//
// <ListGroup>
//   <ListGroup.Item>Home</ListGroup.Item>
//   <ListGroup.Item active>Profile</ListGroup.Item>
//   <ListGroup.Item>Settings</ListGroup.Item>
//   <ListGroup.Item disabled>Disabled</ListGroup.Item>
// </ListGroup>
//
// <ListGroup>
//   <ListGroup.Item variant="success">Berhasil</ListGroup.Item>
//   <ListGroup.Item variant="danger">Gagal</ListGroup.Item>
//   <ListGroup.Item variant="warning">Peringatan</ListGroup.Item>
//   <ListGroup.Item variant="info">Informasi</ListGroup.Item>
// </ListGroup>
//
// <ListGroup flush>
//   <ListGroup.Item>Item pertama</ListGroup.Item>
//   <ListGroup.Item>Item kedua</ListGroup.Item>
// </ListGroup>
//
// <ListGroup>
//   <ListGroup.Item onPress={() => console.log("Home")}>
//     Home
//   </ListGroup.Item>
//   <ListGroup.Item onPress={() => console.log("Profile")}>
//     Profile
//   </ListGroup.Item>
// </ListGroup>
