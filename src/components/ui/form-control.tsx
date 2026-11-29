import { Text, TextInput, View, type TextInputProps } from "react-native";

interface Props extends Omit<TextInputProps, "style"> {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
  inputClassName?: string;
}

// FormControl
// Usage:
// <FormControl
//     label="Nama"
//     placeholder="Masukkan nama"
// />
export default function FormControl({
  label,
  error,
  helperText,
  className,
  inputClassName,
  ...props
}: Props) {
  return (
    <View className={`gap-1.5 ${className ?? ""}`}>
      {label && <Text className="font-medium text-gray-700">{label}</Text>}

      <TextInput
        {...props}
        className={`rounded-md border bg-white px-3 py-2.5 text-gray-900 ${
          error ? "border-red-500" : "border-gray-300"
        } ${inputClassName ?? ""}`}
        placeholderTextColor="#9CA3AF"
      />

      {error ? (
        <Text className="text-xs text-red-600">{error}</Text>
      ) : helperText ? (
        <Text className="text-xs text-gray-500">{helperText}</Text>
      ) : null}
    </View>
  );
}

// Complete Usage:
//
// <FormControl
//     label="Nama"
//     placeholder="Masukkan nama"
// />
//
// <FormControl
//     label="Email"
//     placeholder="nama@email.com"
//     keyboardType="email-address"
// />
//
// <FormControl
//     label="Password"
//     placeholder="Masukkan password"
//     secureTextEntry
// />
//
// <FormControl
//     label="Username"
//     placeholder="Masukkan username"
//     error="Username wajib diisi"
// />
//
// <FormControl
//     label="Alamat"
//     placeholder="Masukkan alamat"
//     helperText="Masukkan alamat lengkap"
//     multiline
//     numberOfLines={4}
// />
