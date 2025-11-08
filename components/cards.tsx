import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, View, type ViewProps } from "react-native";
import { ThemedText } from "./themed-text";

type IconComp = React.ComponentType<any>; // componente icona (es. Shuffle)
type IconElement = React.ReactElement<any>; // elemento JSX (es. <Shuffle />)
type IconProp = IconComp | IconElement | undefined;

export type CardProps = ViewProps & {
  color?: string;
  title?: string;
  description?: string;
  icon?: IconProp;
  onClick?: () => void;
};

export function Card({
  color,
  title,
  description,
  onClick,
  icon,
  ...rest
}: CardProps) {
  const renderIcon = (ic?: IconProp) => {
    if (!ic) return null;
    if (React.isValidElement(ic)) {
      return ic;
    }
    const Icon = ic as IconComp;
    return (
      <Icon
        size={35}
        color={color}
      />
    );
  };

  function withOpacity(hex: string, opacity = 0.5) {
    // rimuove #
    const sanitized = hex.replace("#", "");
    if (sanitized.length !== 6) return hex; // fallback se non valido
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, "0");
    return `#${sanitized}${alpha}`; // #RRGGBBAA
  }

  const gradientColors: readonly [string, string] = [
    withOpacity("#4b1f8c", 0.5),
    withOpacity(color || "#FF4CFF", 0.3),
  ];

  return (
    <Pressable
      style={{ width: "100%" }}
      onPress={onClick}>
      <View
        style={{
          borderWidth: 1,
          borderColor: withOpacity(color || "#FF4CFF", 0.5),
          borderRadius: 20,
          backgroundColor: "#111827CC",
          width: "100%",
          padding: 20,
          display: "flex",
          flexDirection: "row",
          gap: 15,
          overflow: "hidden",
        }}
        {...rest}>
        <LinearGradient
          colors={gradientColors}
          start={[1, 1]}
          end={[0, 0]}
          style={{
            alignItems: "center",
            justifyContent: "center",
            height: 50,
            width: 50,
            borderRadius: 10,
            overflow: "visible",
          }}>
          {renderIcon(icon)}
        </LinearGradient>

        <View style={{ flex: 1 }}>
          <ThemedText type="cardTitle">{title}</ThemedText>
          <ThemedText type="description">{description}</ThemedText>
        </View>
      </View>
    </Pressable>
  );
}
