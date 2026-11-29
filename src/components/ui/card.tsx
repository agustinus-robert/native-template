import { View, type ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children?: React.ReactNode;
}

// Card
// Usage:
// <Card className="shadow-md">
//     <Text>Content</Text>
// </Card>
function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      {...props}
      className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className ?? ""}`}
    >
      {children}
    </View>
  );
}

// Card.Header
// Usage:
// <Card.Header className="bg-gray-50">
//     <Text className="font-bold">Card Title</Text>
// </Card.Header>
function Header({ children, className, ...props }: CardProps) {
  return (
    <View
      {...props}
      className={`px-4 py-3 border-b border-gray-200 ${className ?? ""}`}
    >
      {children}
    </View>
  );
}

// Card.Body
// Usage:
// <Card.Body className="p-6">
//     <Text>Card content goes here.</Text>
// </Card.Body>
function Body({ children, className, ...props }: CardProps) {
  return (
    <View {...props} className={`p-4 ${className ?? ""}`}>
      {children}
    </View>
  );
}

// Card.Footer
// Usage:
// <Card.Footer className="bg-gray-50">
//     <Text>Card footer</Text>
// </Card.Footer>
function Footer({ children, className, ...props }: CardProps) {
  return (
    <View
      {...props}
      className={`px-4 py-3 border-t border-gray-200 ${className ?? ""}`}
    >
      {children}
    </View>
  );
}

Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;

// Complete Usage:
//
// <Card>
//     <Card.Header>
//         <Text>Judul</Text>
//     </Card.Header>
//
//     <Card.Body>
//         <Text>Konten card</Text>
//     </Card.Body>
//
//     <Card.Footer>
//         <Text>Footer</Text>
//     </Card.Footer>
// </Card>
