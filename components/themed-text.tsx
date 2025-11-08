import { StyleProp, Text, TextStyle, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?:
    | "default"
    | "title"
    | "subtitle"
    | "link"
    | "logo"
    | "cardTitle"
    | "description";
};

const PREDEFINED_STYLES: Record<
  NonNullable<ThemedTextProps["type"]>,
  TextStyle
> = {
  default: { fontSize: 22, color: "#FFFFFF" },
  logo: { fontSize: 50, color: "#FFFFFF", fontWeight: "bold", lineHeight: 10 },

  title: { fontSize: 32, color: "#FFFFFF", fontWeight: "bold", lineHeight: 32 },
  subtitle: {
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },

  cardTitle: {
    fontSize: 25,
    color: "#FFFFFF",
    fontWeight: "bold",
    paddingBottom: 5,
  },
  description: { fontSize: 20, color: "#C0C0C0" },

  link: { fontSize: 16, lineHeight: 30, color: "#0a7ea4" }, // il colore qui può essere sovrascritto dal tema
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}: ThemedTextProps) {
  // Se il tipo è 'link', usiamo il colore del tema al posto di quello fisso
  const baseStyle: StyleProp<TextStyle> = {
    ...PREDEFINED_STYLES[type],
  };

  return (
    <Text
      style={[baseStyle, style]}
      {...rest}
    />
  );
}
