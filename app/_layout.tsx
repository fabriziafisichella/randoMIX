/** @jsxImportSource nativewind */

import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

/*
  Immagina lo Stack come se fosse un mazzo di carte.
  Quando prendi una carta e la posi a terra, quello è il livello più basso: in questo caso la home.
  Quando vuoi accedere a qualche rotta più profonda, hai bisogno di prendere un'altra carta e metterla sopra la precedente.
    In questo caso sono le rotte in cartella (tabs): si metteranno tutte allo stesso livello sopra la home.
  Le modali sono casi speciali che devono essere sopra a tutto il resto, per questo vengono messe per ultime.
 */

export const unstable_settings = {
  anchor: 'home',
};

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>

      {/* immagina lo stack come se fosse un mazzo di carte: la più altra nell'elenco è la più bassa sulla quale metti le altre */}
      <Stack>
        {/* metti più in alto la prima schermata visibile: home */}
        <Stack.Screen name="home" options={{ headerShown: false }} />

        {/* quando navighi ad aree interne "metti una carta sulla pila" e accedi a tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* quando usi le modali, devono essere le carte più alte della pila, per questo sono qui */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
