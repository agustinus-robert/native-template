import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
  type ViewProps,
} from "react-native";

interface Option {
  label: string;
  value: string;
}

interface Props extends Omit<ViewProps, "style"> {
  label?: string;
  placeholder?: string;
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
}

// Select
// Usage:
// <Select
//     label="Kategori"
//     placeholder="Pilih kategori"
//     options={[
//         { label: "Laptop", value: "laptop" },
//         { label: "Keyboard", value: "keyboard" },
//     ]}
//     value={category}
//     onChange={setCategory}
// />
export default function Select({
  label,
  placeholder = "Pilih pilihan",
  options,
  value,
  onChange,
  error,
  disabled = false,
  className,
  ...props
}: Props) {
  const [visible, setVisible] = useState(false);

  const selected = options.find((item) => item.value === value);

  function handleSelect(item: Option) {
    onChange(item.value);
    setVisible(false);
  }

  return (
    <View {...props} className={`gap-1.5 ${className ?? ""}`}>
      {label && <Text className="font-medium text-gray-700">{label}</Text>}

      <Pressable
        disabled={disabled}
        onPress={() => setVisible(true)}
        className={`flex-row items-center justify-between rounded-md border bg-white px-3 py-3 ${
          error ? "border-red-500" : "border-gray-300"
        } ${disabled ? "opacity-50" : ""}`}
      >
        <Text className={selected ? "text-gray-900" : "text-gray-400"}>
          {selected?.label ?? placeholder}
        </Text>

        <Text className="text-gray-500">⌄</Text>
      </Pressable>

      {error && <Text className="text-xs text-red-600">{error}</Text>}

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View className="flex-1 justify-center bg-black/50 p-5">
          <Pressable
            className="absolute inset-0"
            onPress={() => setVisible(false)}
          />

          <View className="max-h-96 overflow-hidden rounded-lg bg-white">
            <View className="border-b border-gray-200 px-4 py-3">
              <Text className="font-semibold text-gray-900">
                {label ?? placeholder}
              </Text>
            </View>

            <ScrollView>
              {options.map((item) => {
                const isSelected = item.value === value;

                return (
                  <Pressable
                    key={item.value}
                    onPress={() => handleSelect(item)}
                    className={`border-b border-gray-100 px-4 py-3 ${
                      isSelected ? "bg-blue-50" : ""
                    }`}
                  >
                    <Text
                      className={
                        isSelected
                          ? "font-semibold text-blue-600"
                          : "text-gray-700"
                      }
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Pressable
              onPress={() => setVisible(false)}
              className="items-center border-t border-gray-200 p-3"
            >
              <Text className="font-medium text-gray-600">Tutup</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Complete Usage:
//
// const [category, setCategory] = useState("");
//
// <Select
//     label="Kategori"
//     placeholder="Pilih kategori"
//     value={category}
//     onChange={setCategory}
//     options={[
//         { label: "Laptop", value: "laptop" },
//         { label: "Keyboard", value: "keyboard" },
//         { label: "Mouse", value: "mouse" },
//     ]}
// />
//
// <Select
//     label="Status"
//     value={status}
//     onChange={setStatus}
//     options={[
//         { label: "Aktif", value: "active" },
//         { label: "Tidak Aktif", value: "inactive" },
//     ]}
// />
