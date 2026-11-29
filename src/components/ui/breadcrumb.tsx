import { Pressable, Text, View, type ViewProps } from "react-native";

interface BreadcrumbItem {
  label: string;
  onPress?: () => void;
}

interface Props extends ViewProps {
  items: BreadcrumbItem[];
  separator?: string;
  className?: string;
}

// Breadcrumb
// Usage:
// <Breadcrumb
//     items={[
//         { label: "Home" },
//         { label: "Products" },
//         { label: "Detail" },
//     ]}
// />
export default function Breadcrumb({
  items,
  separator = "/",
  className,
  ...props
}: Props) {
  return (
    <View
      {...props}
      className={`flex-row flex-wrap items-center ${className ?? ""}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <View
            key={`${item.label}-${index}`}
            className="flex-row items-center"
          >
            <Pressable
              disabled={isLast || !item.onPress}
              onPress={item.onPress}
            >
              <Text
                className={
                  isLast ? "font-medium text-gray-900" : "text-blue-600"
                }
              >
                {item.label}
              </Text>
            </Pressable>

            {!isLast && <Text className="mx-2 text-gray-400">{separator}</Text>}
          </View>
        );
      })}
    </View>
  );
}

// Complete Usage:
//
// <Breadcrumb
//     items={[
//         { label: "Home", onPress: () => console.log("Home") },
//         { label: "Products", onPress: () => console.log("Products") },
//         { label: "Laptop" },
//     ]}
// />
//
// <Breadcrumb
//     separator=">"
//     className="my-4"
//     items={[
//         { label: "Home" },
//         { label: "Category" },
//         { label: "Detail" },
//     ]}
// />
