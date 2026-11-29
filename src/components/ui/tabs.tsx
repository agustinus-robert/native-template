import { useState } from "react";
import { Pressable, Text, View, type ViewProps } from "react-native";

interface TabItem {
  label: string;
  value: string;
  content: React.ReactNode;
}

interface Props extends Omit<ViewProps, "style"> {
  items: TabItem[];
  defaultValue?: string;
  className?: string;
  tabClassName?: string;
  activeTabClassName?: string;
  contentClassName?: string;
}

// Tabs
// Usage:
// <Tabs items={[
//     { label: "Home", value: "home", content: <Text>Home Content</Text> },
//     { label: "Profile", value: "profile", content: <Text>Profile Content</Text> },
// ]} />

export default function Tabs({
  items,
  defaultValue,
  className = "",
  tabClassName = "",
  activeTabClassName = "",
  contentClassName = "",
  ...props
}: Props) {
  const [activeTab, setActiveTab] = useState(defaultValue ?? items[0]?.value);

  const selectedTab = items.find((item) => item.value === activeTab);

  return (
    <View {...props} className={className}>
      <View className="flex-row border-b border-gray-200">
        {items.map((item) => {
          const active = activeTab === item.value;

          return (
            <Pressable
              key={item.value}
              onPress={() => setActiveTab(item.value)}
              className={`px-4 py-3 border-b-2 ${
                active ? "border-blue-600" : "border-transparent"
              } ${tabClassName} ${active ? activeTabClassName : ""}`}
            >
              <Text
                className={
                  active ? "text-blue-600 font-semibold" : "text-gray-500"
                }
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className={`pt-4 ${contentClassName}`}>{selectedTab?.content}</View>
    </View>
  );
}

// Complete Usage:
//
// <Tabs
//     defaultValue="home"
//     items={[
//         {
//             label: "Home",
//             value: "home",
//             content: <Text>Home Content</Text>,
//         },
//         {
//             label: "Profile",
//             value: "profile",
//             content: <Text>Profile Content</Text>,
//         },
//         {
//             label: "Settings",
//             value: "settings",
//             content: <Text>Settings Content</Text>,
//         },
//     ]}
// />
