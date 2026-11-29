import { View, type ViewProps, type ViewStyle } from "react-native";

interface Props extends Omit<ViewProps, "style"> {
  children: React.ReactNode;
  gutterX?: number;
  gutterY?: number;
  alignItems?: ViewStyle["alignItems"];
  justifyContent?: ViewStyle["justifyContent"];
  style?: ViewStyle;
}

// Row
// Usage:
// <Row>
//     <View><Text>Content 1</Text></View>
//     <View><Text>Content 2</Text></View>
// </Row>
export default function Row({
  children,
  gutterX = 24,
  gutterY = 0,
  alignItems = "stretch",
  justifyContent = "flex-start",
  style,
  ...props
}: Props) {
  return (
    <View
      {...props}
      style={[
        {
          flexDirection: "row",
          flexWrap: "wrap",
          marginLeft: -(gutterX / 2),
          marginRight: -(gutterX / 2),
          marginTop: -gutterY,
          alignItems,
          justifyContent,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

// Complete Usage:
//
// <Row gutterX={24} gutterY={12}>
//     <View style={{ flex: 1 }}>
//         <Text>Content 1</Text>
//     </View>
//
//     <View style={{ flex: 1 }}>
//         <Text>Content 2</Text>
//     </View>
// </Row>
