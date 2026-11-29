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
//     <Text className="text-green-700">
//         Data berhasil disimpan.
//     </Text>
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

      {children}
    </View>
  );
}

// Complete Usage:
//
// <Alert variant="success" title="Success">
//     <Text className="text-green-700">
//         Data berhasil disimpan.
//     </Text>
// </Alert>
//
// <Alert variant="danger" title="Error">
//     <Text className="text-red-700">
//         Terjadi kesalahan saat menyimpan data.
//     </Text>
// </Alert>
//
// <Alert variant="warning" title="Warning">
//     <Text className="text-yellow-800">
//         Periksa kembali data yang dimasukkan.
//     </Text>
// </Alert>
//
// <Alert variant="info">
//     <Text className="text-cyan-700">
//         Informasi tambahan untuk pengguna.
//     </Text>
// </Alert>
