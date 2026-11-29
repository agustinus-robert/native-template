import { Text, View, type ViewProps } from "react-native";

interface Props extends ViewProps {
  children: React.ReactNode;
  title?: string;
  variant?: "primary" | "success" | "danger" | "warning" | "info";
  className?: string;
}

const variants = {
  primary: {
    container: "bg-blue-50 border-blue-300",
    title: "text-blue-800",
    text: "text-blue-700",
  },
  success: {
    container: "bg-green-50 border-green-300",
    title: "text-green-800",
    text: "text-green-700",
  },
  danger: {
    container: "bg-red-50 border-red-300",
    title: "text-red-800",
    text: "text-red-700",
  },
  warning: {
    container: "bg-yellow-50 border-yellow-300",
    title: "text-yellow-800",
    text: "text-yellow-700",
  },
  info: {
    container: "bg-cyan-50 border-cyan-300",
    title: "text-cyan-800",
    text: "text-cyan-700",
  },
};

// Alert
// Usage:
// <Alert variant="success" title="Success">
//   Data berhasil disimpan.
// </Alert>
export default function Alert({
  children,
  title,
  variant = "primary",
  className,
  ...props
}: Props) {
  const color = variants[variant];

  return (
    <View
      {...props}
      className={`rounded-md border p-4 ${color.container} ${className ?? ""}`}
    >
      {title && (
        <Text className={`mb-1 font-bold ${color.title}`}>{title}</Text>
      )}

      {typeof children === "string" || typeof children === "number" ? (
        <Text className={color.text}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

// Complete Usage:
//
// <Alert variant="success" title="Success">
//   Data berhasil disimpan.
// </Alert>
//
// <Alert variant="danger" title="Error">
//   Terjadi kesalahan saat menyimpan data.
// </Alert>
//
// <Alert variant="warning" title="Warning">
//   Periksa kembali data yang dimasukkan.
// </Alert>
//
// <Alert variant="info">
//   Informasi tambahan untuk pengguna.
// </Alert>
