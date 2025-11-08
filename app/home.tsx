import { Card } from "@/components/cards";
import { Logo } from "@/components/logo";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Check, Shuffle, Users } from "lucide-react-native";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { homeStyles } from "./(styles)/_home.styles";

/* PAGINA ESTERNA */

export default function Home() {
  const router = useRouter();

  const [activeSplash, setActiveSplash] = useState(true);

  const buttons = [
    {
      color: "#A78BFA",
      title: "Smart Random Selection",
      description: "Pick from categories, tags, or all your items at once",
      icon: Shuffle,
    },
    {
      color: "#FF4CFF",
      title: "Share with Friends",
      description:
        "Create groups, share lists, and challenge friends with ratings",
      icon: Users,
    },
    {
      color: "#22D3EE",
      title: "Track Progress",
      description: "Add completion steps for TV shows, movie series and more",
      icon: Check,
    },
  ];

  return (
    <SafeAreaView style={homeStyles.externalContainer}>
      <LinearGradient
        colors={["#1b0f3c", "#4b1f8c", "#4b1f8c", "#1b0f3c"]}
        locations={[0, 0.45, 0.55, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1.5, y: 0.6 }}
        style={{ flex: 1, padding: 16 }}>
        {activeSplash ?
          <Pressable
            style={{ flex: 1 }}
            onPress={() => {
              setActiveSplash(false);
            }}>
            <ThemedView variant="splashScreen">
              <Image
                source={require("@/assets/images/react-logo.png")}
                style={{
                  height: 150,
                  aspectRatio: 1,
                }}
              />
              <Logo />
            </ThemedView>
          </Pressable>
        : <>
            <ThemedView variant="splashScreen">
              <>
                {/* HEADING */}
                <Image
                  source={require("@/assets/images/react-logo.png")}
                  style={{
                    height: 100,
                    aspectRatio: 1,
                  }}
                />
                <Logo />

                <ThemedText type="subtitle">
                  Never struggle with decisions again
                </ThemedText>
              </>
              <>
                {/* CARDS */}
                <View
                  style={{
                    width: "100%",
                    display: "flex",
                    gap: 10,
                    paddingTop: 50,
                  }}>
                  {buttons.map((b, idx) => (
                    <Card
                      color={b.color}
                      title={b.title}
                      icon={b.icon}
                      description={b.description}
                      key={idx}
                    />
                  ))}
                </View>
              </>
            </ThemedView>
          </>
        }
      </LinearGradient>
    </SafeAreaView>
  );
}
