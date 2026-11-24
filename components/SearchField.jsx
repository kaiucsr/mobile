import { StyleSheet, Text, TextInput, View } from "react-native"
import { colors, fonts } from "../constants/theme"

/** @param {{ placeholder: string }} props */
export default function SearchField({ placeholder }) {
  return (
    <View style={styles.search}>
      <Text
        style={styles.searchIcon}
        accessible={false}
      >
        ⌕
      </Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        editable={false}
        accessibilityLabel={placeholder}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#F2E9E1"
  },
  searchIcon: {
    fontSize: 28,
    lineHeight: 32,
    width: 28,
    textAlign: "center",
    color: colors.muted
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.text,
    paddingVertical: 14
  }
})
