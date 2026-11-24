import { ScrollView, StyleSheet, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../constants/theme"

/** @param {{ children: import('react').ReactNode }} props */
export default function Screen({ children }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.frame}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background
  },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center"
  },
  content: {
    paddingBottom: 24
  }
})
