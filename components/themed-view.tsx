import { StyleProp, View, ViewStyle, type ViewProps } from 'react-native';

// Definiamo due stili principali tra cui scegliere
const PREDEFINED_STYLES: Record<string, ViewStyle> = {
  noSafeArea: {
    // DA PERFEZIONARE PERCHE' FA SCHIFO
    padding: 16,
    borderRadius: 12,
  },
  inSafeArea: {
    borderColor: "#FFFFFF",
    borderWidth: 1,
    padding: 24,
    borderRadius: 0,
    flex: 1,
    overflow: "scroll",
  },
  splashScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10
  }
};

export type ThemedViewProps = ViewProps & {
  variant?: 'inSafeArea' | 'noSafeArea' | 'splashScreen';
};

export function ThemedView({ variant = 'inSafeArea', style, ...otherProps }: ThemedViewProps) {
  const selectedStyle: StyleProp<ViewStyle> = PREDEFINED_STYLES[variant];

  return <View style={[selectedStyle, style]} {...otherProps} />;
}
