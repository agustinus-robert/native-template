import { Pressable, Text, View, type ViewProps } from "react-native";

interface Props extends Omit<ViewProps, "style"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

// Check
// Usage:
// <Check
//     checked={checked}
//     onChange={setChecked}
//     label="Saya menyetujui syarat dan ketentuan"
// />
export default function Check({
  checked,
  onChange,
  label,
  disabled = false,
  className,
  ...props
}: Props) {
  return (
    <Pressable
      {...props}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      className={`flex-row items-center gap-2 ${disabled ? "opacity-50" : ""} ${className ?? ""}`}
    >
      <View
        className={`h-5 w-5 items-center justify-center rounded border ${
          checked ? "border-blue-600 bg-blue-600" : "border-gray-400 bg-white"
        }`}
      >
        {checked && <Text className="text-xs font-bold text-white">✓</Text>}
      </View>

      {label && <Text className="flex-1 text-gray-700">{label}</Text>}
    </Pressable>
  );
}

// Complete Usage:
//
// const [checked, setChecked] = useState(false);
//
// <Check
//     checked={checked}
//     onChange={setChecked}
//     label="Ingat saya"
// />
//
// const [terms, setTerms] = useState(false);
//
// <Check
//     checked={terms}
//     onChange={setTerms}
//     label="Saya menyetujui syarat dan ketentuan"
// />
//
// <Check
//     checked={true}
//     onChange={() => {}}
//     label="Checkbox disabled"
//     disabled
// />
