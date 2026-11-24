import { useFonts } from "expo-font"
import { Slot } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { colors } from "../constants/theme"

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    OutfitBold: require("../assets/fonts/outfit-bold.ttf"),
    JakartaRegular: require("../assets/fonts/plus-jakarta-sans-regular.ttf")
  })

  if (fontError) {
    return (
      <View style={styles.loading}>
        <Text>
          Não foi possível carregar as fontes. Recarregue o aplicativo.
        </Text>
      </View>
    )
  }

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          color={colors.primary}
          accessibilityLabel="Carregando"
        />
      </View>
    )
  }

  return (
    <>
      <StatusBar style="dark" />
      <Slot />
    </>
  )
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.background
  }
})
