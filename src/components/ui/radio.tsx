import { Pressable, Text, View, type ViewProps } from "react-native";

interface Option {
  label: string;
  value: string;
}

interface Props extends Omit<ViewProps, "style"> {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  direction?: "row" | "column";
  disabled?: boolean;
  className?: string;
}

// Radio
// Usage:
// <Radio
//     value={gender}
//     onChange={setGender}
//     options={[
//         { label: "Laki-laki", value: "male" },
//         { label: "Perempuan", value: "female" },
//     ]}
// />
export default function Radio({
  options,
  value,
  onChange,
  direction = "column",
  disabled = false,
  className,
  ...props
}: Props) {
  return (
    <View
      {...props}
      className={`${direction === "row" ? "flex-row flex-wrap" : "flex-col"} gap-3 ${className ?? ""}`}
    >
      {options.map((item) => {
        const selected = value === item.value;

        return (
          <Pressable
            key={item.value}
            disabled={disabled}
            onPress={() => onChange(item.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, disabled }}
            className={`flex-row items-center gap-2 ${
              disabled ? "opacity-50" : ""
            }`}
          >
            <View
              className={`h-5 w-5 items-center justify-center rounded-full border ${
                selected ? "border-blue-600" : "border-gray-400"
              }`}
            >
              {selected && (
                <View className="h-2.5 w-2.5 rounded-full bg-blue-600" />
              )}
            </View>

            <Text className="text-gray-700">{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// Complete Usage:
//
// const [gender, setGender] = useState("male");
//
// <Radio
//     value={gender}
//     onChange={setGender}
//     options={[
//         { label: "Laki-laki", value: "male" },
//         { label: "Perempuan", value: "female" },
//     ]}
// />
//
// const [payment, setPayment] = useState("transfer");
//
// <Radio
//     direction="row"
//     value={payment}
//     onChange={setPayment}
//     options={[
//         { label: "Transfer", value: "transfer" },
//         { label: "COD", value: "cod" },
//         { label: "E-Wallet", value: "ewallet" },
//     ]}
// />
