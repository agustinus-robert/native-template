import { TextInput, View, type TextInputProps } from "react-native";

interface Props extends Omit<TextInputProps, "style"> {
  prepend?: React.ReactNode;
  append?: React.ReactNode;
  className?: string;
  inputClassName?: string;
}

// InputGroup
// Usage:
// <InputGroup
//     prepend={<Text>Rp</Text>}
//     placeholder="Masukkan harga"
// />
export default function InputGroup({
  prepend,
  append,
  className,
  inputClassName,
  ...props
}: Props) {
  return (
    <View
      className={`flex-row items-stretch overflow-hidden rounded-md border border-gray-300 bg-white ${className ?? ""}`}
    >
      {prepend && (
        <View className="items-center justify-center border-r border-gray-300 bg-gray-100 px-3">
          {prepend}
        </View>
      )}

      <TextInput
        {...props}
        className={`min-w-0 flex-1 px-3 py-2.5 text-gray-900 ${inputClassName ?? ""}`}
        placeholderTextColor="#9CA3AF"
      />

      {append && (
        <View className="items-center justify-center border-l border-gray-300 bg-gray-100 px-3">
          {append}
        </View>
      )}
    </View>
  );
}

// Complete Usage:
//
// <InputGroup
//     prepend={<Text>Rp</Text>}
//     placeholder="Masukkan harga"
//     keyboardType="numeric"
// />
//
// <InputGroup
//     placeholder="Masukkan domain"
//     append={<Text>.com</Text>}
// />
//
// <InputGroup
//     prepend={<Text>https://</Text>}
//     placeholder="example.com"
// />
//
// <InputGroup
//     prepend={<Text>@</Text>}
//     placeholder="username"
//     append={<Text className="text-green-600">✓</Text>}
// />
