import Slider from "@react-native-community/slider";
import { Text, View, type ViewProps } from "react-native";

interface Props extends Omit<ViewProps, "style"> {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  disabled?: boolean;
  className?: string;
}

// Range
// Usage:
// <Range
//     value={price}
//     onChange={setPrice}
//     min={0}
//     max={1000000}
// />
export default function Range({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = true,
  disabled = false,
  className,
  ...props
}: Props) {
  return (
    <View {...props} className={`gap-2 ${className ?? ""}`}>
      <View className="flex-row items-center justify-between">
        {label && <Text className="font-medium text-gray-700">{label}</Text>}

        {showValue && <Text className="text-sm text-gray-600">{value}</Text>}
      </View>

      <Slider
        value={value}
        minimumValue={min}
        maximumValue={max}
        step={step}
        disabled={disabled}
        onValueChange={onChange}
        minimumTrackTintColor="#2563EB"
        maximumTrackTintColor="#D1D5DB"
        thumbTintColor="#2563EB"
      />

      <View className="flex-row justify-between">
        <Text className="text-xs text-gray-500">{min}</Text>
        <Text className="text-xs text-gray-500">{max}</Text>
      </View>
    </View>
  );
}

// Complete Usage:
//
// const [price, setPrice] = useState(500000);
//
// <Range
//     label="Harga"
//     value={price}
//     onChange={setPrice}
//     min={0}
//     max={1000000}
//     step={10000}
// />
//
// <Range
//     label="Rating"
//     value={rating}
//     onChange={setRating}
//     min={0}
//     max={5}
//     step={0.5}
// />
