import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fonts } from "../constants/theme";

export default function WelcomeScreen() {
  const { width, height } = useWindowDimensions();
  const artworkWidth = Math.min(width, 600);
  const compact = height < 650;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.frame}>
        <View
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <View
            style={[
              styles.upperCurve,
              {
                width: artworkWidth * 1.8,
                height: artworkWidth * 1.15,
                top: -artworkWidth * 0.68,
                left: -artworkWidth * 0.36,
              },
            ]}
          />
          <View
            style={[
              styles.lowerCurve,
              {
                width: artworkWidth * 1.85,
                height: artworkWidth * 1.9,
                top: height * 0.3,
                left: -artworkWidth * 0.28,
              },
            ]}
          />
          <View style={styles.bottomShade} />
        </View>

        <SafeAreaView style={styles.safe}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.content,
              compact && styles.compactContent,
            ]}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <Image
              source={require("../assets/LogoSemBG.png")}
              style={[styles.logo, compact && styles.compactLogo]}
              resizeMode="contain"
              accessibilityLabel="ComeAí"
            />

            <View style={[styles.spacer, compact && styles.compactSpacer]} />

            <View style={styles.introduction}>
              <Text
                style={[styles.title, compact && styles.compactTitle]}
                accessibilityRole="header"
              >
                Grandes sabores,{"\n"}perto de você.
              </Text>
              <Text style={styles.description}>
                Encontre restaurantes, explore cardápios e peça seus favoritos
                sem complicação com o ComeAí.
              </Text>

              <Link href="/login" asChild>
                <Pressable style={styles.button}>
                  <Text style={styles.buttonText}>Entrar no ComeAí</Text>
                  <View style={styles.arrow} accessible={false}>
                    <View style={styles.arrowLine} />
                    <View style={styles.arrowHead} />
                  </View>
                </Pressable>
              </Link>

              <Text style={styles.terms}>
                Ao continuar, você concorda com os{" "}
                <Text style={styles.termsHighlight}>Termos de Uso</Text> e a{" "}
                <Text style={styles.termsHighlight}>
                  Política de Privacidade
                </Text>
                {" do ComeAí."}
              </Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    overflow: "hidden",
    backgroundColor: colors.primary,
    backgroundImage:
      "linear-gradient(160deg, #FF9048 0%, #FF6B35 55%, #F15B28 100%)",
  },
  upperCurve: {
    position: "absolute",
    borderRadius: "50%",
    transform: [{ rotate: "-20deg" }],
    backgroundColor: "#FF9C52",
    backgroundImage:
      "linear-gradient(160deg, #FF8742 35%, #FF9C52 80%, #FFC78C 94%, #FFF0D4 100%)",
    boxShadow: "0 12px 28px rgba(255, 231, 193, 0.35)",
  },
  lowerCurve: {
    position: "absolute",
    borderRadius: "50%",
    transform: [{ rotate: "-30deg" }],
    backgroundColor: colors.primary,
    backgroundImage:
      "linear-gradient(155deg, #FFF0D4 0%, #FFC38C 8%, #FF9D57 19%, #FF773B 45%, #FF6B35 78%)",
  },
  bottomShade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "60%",
    backgroundImage:
      "linear-gradient(180deg, rgba(205, 62, 17, 0) 0%, rgba(205, 62, 17, 0.7) 65%, #C84318 100%)",
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 32,
    paddingTop: 24,
    paddingBottom: 28,
  },
  compactContent: {
    paddingTop: 14,
    paddingBottom: 20,
    paddingHorizontal: 28,
  },
  logo: {
    width: 174,
    height: 100,
    tintColor: colors.surface,
  },
  compactLogo: {
    width: 140,
    height: 80,
  },
  spacer: {
    flex: 1,
    minHeight: 150,
  },
  compactSpacer: {
    minHeight: 76,
  },
  introduction: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 36,
    color: colors.surface,
    textAlign: "center",
  },
  compactTitle: {
    fontSize: 26,
    lineHeight: 32,
  },
  description: {
    marginTop: 14,
    maxWidth: 310,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: "#FFF5EB",
    textAlign: "center",
  },
  button: {
    width: "100%",
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 28,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
    backgroundColor: colors.surface,
  },
  buttonText: {
    flexShrink: 1,
    fontFamily: fonts.heading,
    fontSize: 15,
    color: "#BB3900",
    textAlign: "center",
  },
  arrow: {
    width: 15,
    height: 16,
    justifyContent: "center",
  },
  arrowLine: {
    width: 14,
    height: 1.5,
    backgroundColor: "#BB3900",
  },
  arrowHead: {
    position: "absolute",
    right: 1,
    width: 8,
    height: 8,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: "#BB3900",
    transform: [{ rotate: "45deg" }],
  },
  terms: {
    marginTop: 28,
    maxWidth: 290,
    fontFamily: fonts.body,
    fontSize: 9,
    lineHeight: 14,
    color: "#FFEDE1",
    textAlign: "center",
  },
  termsHighlight: {
    textDecorationLine: "underline",
  },
});
