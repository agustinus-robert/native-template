import { ScrollView, Text, View, type ViewProps } from "react-native";

interface Column {
  key: string;
  label: string;
  width?: number;
  align?: "left" | "center" | "right";
}

interface Props extends Omit<ViewProps, "style"> {
  columns: Column[];
  data: Record<string, React.ReactNode>[];
  bordered?: boolean;
  striped?: boolean;
  className?: string;
  headerClassName?: string;
  rowClassName?: string;
}

// Table
// Usage:
// <Table columns={[{ key: "name", label: "Name" }]} data={[{ name: "John" }]} />

export default function Table({
  columns,
  data,
  bordered = true,
  striped = false,
  className = "",
  headerClassName = "",
  rowClassName = "",
  ...props
}: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        {...props}
        className={`overflow-hidden rounded-md ${
          bordered ? "border border-gray-200" : ""
        } ${className}`}
      >
        <View className="flex-row bg-gray-100">
          {columns.map((column) => (
            <View
              key={column.key}
              style={{
                width: column.width ?? 140,
              }}
              className={`px-4 py-3 ${headerClassName}`}
            >
              <Text
                className="font-semibold text-gray-700"
                style={{ textAlign: column.align ?? "left" }}
              >
                {column.label}
              </Text>
            </View>
          ))}
        </View>

        {data.map((row, rowIndex) => (
          <View
            key={rowIndex}
            className={`flex-row ${
              bordered ? "border-t border-gray-200" : ""
            } ${
              striped && rowIndex % 2 === 1 ? "bg-gray-50" : "bg-white"
            } ${rowClassName}`}
          >
            {columns.map((column) => (
              <View
                key={column.key}
                style={{
                  width: column.width ?? 140,
                }}
                className="px-4 py-3"
              >
                {typeof row[column.key] === "string" ||
                typeof row[column.key] === "number" ? (
                  <Text
                    className="text-gray-700"
                    style={{
                      textAlign: column.align ?? "left",
                    }}
                  >
                    {row[column.key]}
                  </Text>
                ) : (
                  <View>{row[column.key]}</View>
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// Complete Usage:
//
// <Table
//     bordered
//     striped
//     columns={[
//         { key: "id", label: "ID", width: 60 },
//         { key: "name", label: "Nama", width: 160 },
//         { key: "email", label: "Email", width: 220 },
//     ]}
//     data={[
//         { id: 1, name: "John", email: "john@example.com" },
//         { id: 2, name: "Jane", email: "jane@example.com" },
//     ]}
// />
