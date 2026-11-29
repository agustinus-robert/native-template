import {
  Image as RNImage,
  type ImageProps,
  type ImageStyle,
} from "react-native";

interface Props extends Omit<ImageProps, "style"> {
  className?: string;
  style?: ImageStyle;
}

const imageClasses: Record<string, ImageStyle> = {
  // Responsive
  "img-fluid": {
    width: "100%",
  },

  "w-100": {
    width: "100%",
  },

  "h-auto": {
    height: undefined,
  },

  // Thumbnail
  "img-thumbnail": {
    borderWidth: 1,
    borderColor: "#dee2e6",
    padding: 4,
    borderRadius: 6,
  },

  // Border radius
  rounded: {
    borderRadius: 6,
  },

  "rounded-circle": {
    borderRadius: 9999,
  },

  "rounded-pill": {
    borderRadius: 9999,
  },

  // Card image
  "card-img-top": {
    width: "100%",
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },

  "card-img-bottom": {
    width: "100%",
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },

  // Object fit
  "object-cover": {
    resizeMode: "cover",
  },

  "object-contain": {
    resizeMode: "contain",
  },
};

// Image
// Usage:
// <Image source={{ uri: "https://example.com/image.jpg" }} className="img-fluid rounded" />

export default function Image({ className = "", style, ...props }: Props) {
  const styles = className
    .split(" ")
    .map((className) => imageClasses[className])
    .filter(Boolean);

  return <RNImage {...props} style={[...styles, style]} />;
}

// Complete Usage:
//
// <Image
//     source={{ uri: "https://example.com/image.jpg" }}
//     className="img-fluid rounded"
// />
//
// <Image
//     source={{ uri: "https://example.com/image.jpg" }}
//     className="w-100 object-cover card-img-top"
//     style={{ height: 200 }}
// />
//
// <Image
//     source={{ uri: "https://example.com/avatar.jpg" }}
//     className="rounded-circle"
//     style={{ width: 80, height: 80 }}
// />
//
// <Image
//     source={{ uri: "https://example.com/image.jpg" }}
//     className="img-thumbnail"
//     style={{ width: 200, height: 150 }}
// />
//
// <Image
//     source={{ uri: "https://example.com/image.jpg" }}
//     className="object-contain"
//     style={{ width: 200, height: 150 }}
// />
