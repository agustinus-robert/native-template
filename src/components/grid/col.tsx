import {
  View,
  useWindowDimensions,
  type ViewProps,
  type ViewStyle,
} from "react-native";

interface Props extends Omit<ViewProps, "style"> {
  children: React.ReactNode;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xxl?: number;
  gutterX?: number;
  gutterY?: number;
  style?: ViewStyle;
}

// Col
// Usage:
// <Col xs={12} md={6}>
//     <Text>Content</Text>
// </Col>
const breakpoints = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400,
};

export default function Col({
  children,
  xs = 12,
  sm,
  md,
  lg,
  xl,
  xxl,
  gutterX = 24,
  gutterY = 0,
  style,
  ...props
}: Props) {
  const { width } = useWindowDimensions();

  const columns = [
    { breakpoint: 0, value: xs },
    { breakpoint: breakpoints.sm, value: sm },
    { breakpoint: breakpoints.md, value: md },
    { breakpoint: breakpoints.lg, value: lg },
    { breakpoint: breakpoints.xl, value: xl },
    { breakpoint: breakpoints.xxl, value: xxl },
  ];

  const column = columns
    .filter((item) => item.value !== undefined && width >= item.breakpoint)
    .at(-1);

  const span = column?.value ?? 12;
  const percentage = `${(span / 12) * 100}%`;

  return (
    <View
      {...props}
      style={[
        {
          width: percentage,
          maxWidth: percentage,
          flexBasis: percentage,
          flexGrow: 0,
          flexShrink: 0,
          paddingHorizontal: gutterX / 2,
          paddingTop: gutterY,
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
// <Col xs={12} md={6}>
//     <Text>Kolom kiri</Text>
// </Col>
//
// <Col xs={12} md={6}>
//     <Text>Kolom kanan</Text>
// </Col>
