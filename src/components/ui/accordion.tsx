import { useState } from "react";
import { Pressable, Text, View, type ViewProps } from "react-native";

interface Props extends ViewProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

// Accordion
// Usage:
// <Accordion title="Informasi Produk">
//     <Text>Detail informasi produk.</Text>
// </Accordion>
export default function Accordion({
  title,
  children,
  defaultOpen = false,
  className,
  ...props
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <View
      {...props}
      className={`overflow-hidden rounded-md border border-gray-200 ${className ?? ""}`}
    >
      <Pressable
        onPress={() => setIsOpen(!isOpen)}
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
        className="flex-row items-center justify-between bg-gray-50 px-4 py-3"
      >
        <Text className="font-semibold text-gray-800">{title}</Text>

        <Text className="text-lg text-gray-600">{isOpen ? "−" : "+"}</Text>
      </Pressable>

      {isOpen && (
        <View className="border-t border-gray-200 p-4">{children}</View>
      )}
    </View>
  );
}

// Complete Usage:
//
// <Accordion title="Informasi Produk">
//     <Text className="text-gray-700">
//         Detail informasi produk.
//     </Text>
// </Accordion>
//
// <Accordion title="Spesifikasi" defaultOpen>
//     <Text className="text-gray-700">
//         RAM 16 GB
//     </Text>
//     <Text className="text-gray-700">
//         SSD 512 GB
//     </Text>
// </Accordion>
//
// <Accordion title="Garansi" className="mt-3">
//     <Text className="text-gray-700">
//         Garansi resmi 1 tahun.
//     </Text>
// </Accordion>
