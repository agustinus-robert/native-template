import { Text, View, type ViewProps } from "react-native";

interface Props extends Omit<ViewProps, "style"> {
  children?: React.ReactNode;
  message: string;
  status?: "valid" | "invalid" | "default";
  className?: string;
}

// Validation
// Usage:
// <Validation status="invalid" message="Email tidak valid" />
export default function Validation({
  children,
  message,
  status = "default",
  className,
  ...props
}: Props) {
  const colors = {
    valid: "text-green-600",
    invalid: "text-red-600",
    default: "text-gray-500",
  };

  return (
    <View {...props} className={`gap-1 ${className ?? ""}`}>
      {children}

      <Text className={`text-xs ${colors[status]}`}>{message}</Text>
    </View>
  );
}

// Complete Usage:
//
// <Validation
//     status="valid"
//     message="Email sudah benar"
// />
//
// <Validation
//     status="invalid"
//     message="Password minimal 8 karakter"
// />
//
// <Validation
//     status="default"
//     message="Masukkan alamat email aktif"
// />
//
// <Validation
//     status="invalid"
//     message="Nomor telepon wajib diisi"
// >
//     <FormControl
//         label="Nomor Telepon"
//         placeholder="08xxxxxxxxxx"
//     />
// </Validation>
