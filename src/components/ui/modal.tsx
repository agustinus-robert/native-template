import {
  Pressable,
  Modal as RNModal,
  Text,
  View,
  type ViewProps,
} from "react-native";

interface Props extends ViewProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  className?: string;
}

// Modal
// Usage:
// <Modal visible={visible} onClose={() => setVisible(false)} title="Detail">
//     <Text>Modal content</Text>
// </Modal>
export default function Modal({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  closeOnBackdrop = true,
  className,
  ...props
}: Props) {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/50 p-4">
        <Pressable
          className="absolute inset-0"
          onPress={closeOnBackdrop ? onClose : undefined}
        />

        <View
          {...props}
          className={`w-full max-w-lg overflow-hidden rounded-lg bg-white ${className ?? ""}`}
        >
          {(title || showCloseButton) && (
            <View className="flex-row items-center justify-between border-b border-gray-200 px-4 py-3">
              {title ? (
                <Text className="text-lg font-semibold text-gray-900">
                  {title}
                </Text>
              ) : (
                <View />
              )}

              {showCloseButton && (
                <Pressable onPress={onClose} hitSlop={10}>
                  <Text className="text-xl text-gray-500">×</Text>
                </Pressable>
              )}
            </View>
          )}

          <View className="p-4">{children}</View>
        </View>
      </View>
    </RNModal>
  );
}

// Complete Usage:
//
// const [visible, setVisible] = useState(false);
//
// <Button onPress={() => setVisible(true)}>
//     <Text className="text-white">Open Modal</Text>
// </Button>
//
// <Modal
//     visible={visible}
//     onClose={() => setVisible(false)}
//     title="Detail Produk"
// >
//     <Text className="text-gray-700">
//         Ini adalah isi modal.
//     </Text>
//
//     <Button
//         className="mt-4"
//         onPress={() => setVisible(false)}
//     >
//         <Text className="text-white">Tutup</Text>
//     </Button>
// </Modal>
